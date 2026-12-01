// Tasks:
// 1. Write a function to download data from a url.
// 2. Write a function to save that downloaded data in a file and return the filename.
// 3. Write a function to upload the file written in  previous step to a newurl.

function downloadData(url, callback) {
  /**
   * Downloads content from the given url and passed the
   * downloaded content to the given callback
   */
  console.log(`Starting to download data from ${url}...`);
  setTimeout(() => {
    console.log(`Downloaded data from ${url}`);
    const content = `ABCDEF`; // Simulated content
    callback(content);
  }, 4000);
}

function writeFile(data, callback) {
  console.log("Started writing a file with", data);
  setTimeout(() => {
    console.log("Completed writing the data in a file");
    const filename = "file.txt";
    callback(filename);
  }, 4000);
}

function upload(url, file, callback) {
  console.log("Started uploading", file, "on", url);
  setTimeout(() => {
    console.log("Upload completed");
    const response = "SUCCESS";
    callback(response);
  }, 2000);
}

download("www.xyz.com", function processDownload(content) {
  console.log("We are now going to process the downloaded content");
  writeFile(content, function processWrite(filename) {
    console.log("We have downloaded and written the file, now will upload");
    upload("www.upload.com", filename, function processUpload(response) {
      console.log("we have uploaded with", response);
    });
  });
});

// Converting the above code to use promises instead of callbacks

function downloadDataPromise(url) {
  return new Promise(function exec(resolve, reject) {
    console.log("Starting to download data from", url);
    setTimeout(() => {
      console.log("Downloading completed");
      const content = "ABCDEF"; // Dummy content
      resolve(content);
    }, 4000);
  });
}

function writeFilePromise(data) {
  return new Promise(function (resolve, reject) {
    console.log("Started writing a file with", data);
    setTimeout(() => {
      console.log("Completed writing the data in a file");
      const filename = "file.txt";
      resolve(filename);
    }, 5000);
  });
}

function uploadDataPromise(file, url) {
  return new Promise(function (resolve, reject) {
    console.log("Started uploading", file, "on", url);
    setTimeout(() => {
      console.log("Upload completed");
      const response = "Success";
      resolve(response);
    }, 2000);
  });
}

downloadDataPromise("www.xyz.com")
  .then(function processDownloadC(content) {
    console.log("Downloading done with following value", value);
    return writefilePromise(content);
  })
  .then(function processWrite(content) {
    console.log("Writing done with following value", value);
    return uploadDataPromise(content, "www.upload.com");
  })
  .then(function processUpload(response) {
    console.log("Uploading done with following value", value);
  });
