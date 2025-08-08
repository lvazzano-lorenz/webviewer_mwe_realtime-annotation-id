forked from [webviewer-samples / webviewer-realtime-collaboration-sqlite3](https://github.com/ApryseSDK/webviewer-samples/tree/main/webviewer-realtime-collaboration-sqlite3)

## Install

```
npm i --force --package-lock=false
```

## Run

```
npm start
```

## Testing Results with `@pdftron/webviewer` version...:

`~11.3`: ✅ ok

`~11.4`: ✅ ok

`~11.5`: ❌ error:
```
webviewer-core.min.js:2122 
 Uncaught (in promise) TypeError: Cannot read properties of undefined (reading 'action')
    at n.<anonymous> (webviewer-core.min.js:2122:80)
    at b (webviewer-core.min.js:66:50)
    at Object.next (webviewer-core.min.js:64:325)
    at w (webviewer-core.min.js:64:92)
```

`~11.6`: ❌ error:
```
webviewer-core.min.js:2183 
 Uncaught (in promise) TypeError: Cannot read properties of undefined (reading 'action')
    at n.<anonymous> (webviewer-core.min.js:2183:498)
    at a (webviewer-core.min.js:66:50)
    at Object.next (webviewer-core.min.js:64:323)
    at w (webviewer-core.min.js:64:92)
```

`11.7.0-20250808`: ❌ error:
```
webviewer-core.min.js:2208
  Uncaught (in promise) TypeError: Cannot read properties of undefined (reading 'action')
    at n.<anonymous> (webviewer-core.min.js:2208:17)
    at b (webviewer-core.min.js:67:50)
    at Object.next (webviewer-core.min.js:65:323)
    at y (webviewer-core.min.js:65:92)
```
