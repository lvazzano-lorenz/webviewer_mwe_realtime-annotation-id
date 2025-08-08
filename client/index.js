const viewerElement = document.getElementById("viewer");

let viewer = null;
let annotationManager = null;
let Annotations = null;

const DOCUMENT_ID = "webviewer-demo-1";
const hostName = window.location.hostname;
const url = `ws://${hostName}:8181`;
const connection = new WebSocket(url);
const nameList = [
  "Andy",
  "Andrew",
  "Logan",
  "Justin",
  "Matt",
  "Sardor",
  "Zhijie",
  "James",
  "Kristian",
  "Mary",
  "Patricia",
  "Jennifer",
  "Linda",
  "David",
  "Joseph",
  "Thomas",
  "Naman",
  "Nancy",
  "Sandra",
];

connection.onerror = (error) => {
  console.warn(`Error from WebSocket: ${error}`);
};

WebViewer.Iframe(
  {
    path: "lib", // path to the PDFTron 'lib' folder
    initialDoc:
      "https://pdftron.s3.amazonaws.com/downloads/pl/webviewer-demo.pdf",
  },
  viewerElement
).then((instance) => {
  // Instance is ready here
  viewer = instance;

  annotationManager = instance.Core.documentViewer.getAnnotationManager();
  Annotations = instance.Core.Annotations;

  instance.UI.openElements(["leftPanel"]);

  // Assign a random name to client
  annotationManager.setCurrentUser(
    nameList[Math.floor(Math.random() * nameList.length)]
  );

  annotationManager.addEventListener(
    "annotationChanged",
    async (annotations, action, info) => {
      if (info.imported) {
        return;
      }

      annotations.forEach((annotation) => {
        sendAnnotationChange(action, annotation);
      });
    }
  );

  connection.onmessage = async (message) => {
    const { documentId, action, annotationId, annotationData } = JSON.parse(
      message.data
    );

    console.log("message", {
      documentId,
      action,
      annotationId,
      annotationData,
    });

    if (documentId !== DOCUMENT_ID) {
      return;
    }

    switch (action) {
      case "add":
        {
          const annotation = applyChanges(
            annotationData,
            new Annotations.StickyAnnotation() //
          );
          annotationManager.addAnnotation(
            annotation,
            { imported: true } // to avoid looping
          );
          annotationManager.drawAnnotationsFromList(annotation);
        }
        break;
      case "modify":
        {
          const annotation = applyChanges(
            annotationData,
            annotationManager.getAnnotationById(annotationId) //
          );
          annotationManager.updateAnnotation(annotation);
          annotationManager.drawAnnotationsFromList(annotation);
        }
        break;
    }
  };
});

const sendAnnotationChange = (action, annotation) => {
  connection.send(
    JSON.stringify({
      documentId: DOCUMENT_ID,
      action,
      annotationId: annotation.Id,
      annotationData: extractAnnotationData(annotation),
    })
  );
};

const extractAnnotationData = (annotation) => {
  return {
    Id: annotation.Id,
    PageNumber: annotation.PageNumber,
    X: annotation.X,
    Y: annotation.Y,
    Width: annotation.Width,
    Height: annotation.Height,
    Author: annotation.Author,
    Subject: annotation.Subject,
    Contents: annotation.getContents(),
  };
};

const applyChanges = (changes, annotation) => {
  annotation.Id = changes.Id;
  annotation.PageNumber = changes.PageNumber;
  annotation.X = changes.X;
  annotation.Y = changes.Y;
  annotation.Width = changes.Width;
  annotation.Height = changes.Height;
  annotation.Author = changes.Author;
  annotation.Subject = changes.Subject;

  annotation.setContents(changes.Contents);

  return annotation;
};
