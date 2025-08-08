const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8181 });

module.exports = (app) => {
  wss.on("connection", (ws) => {
    ws.on("message", (message) => {
      let { documentId, action, annotationId, annotationData } =
        JSON.parse(message);

      const originalAnnotationId = annotationId;
      const targetAnnotationId =
        action !== "add" // create internal id when adding a new annotation
          ? annotationId
          : "A" + new Date().getTime(); // dummy code, in production a unique ID is generated

      annotationData.Id = targetAnnotationId;

      wss.clients.forEach((client) => {
        if (client.readyState !== WebSocket.OPEN) {
          return;
        }

        if (ws !== client) {
          client.send(
            JSON.stringify({
              documentId,
              action,
              annotationId: targetAnnotationId,
              annotationData
            })
          );
        } else {
          if (action === "add") {
            client.send(
              JSON.stringify({
                documentId,
                action: "modify",
                annotationId: originalAnnotationId,
                annotationData
              })
            );
          }
          // else: do not loop-back to sender
        }
      });

      //
    });
  });
};
