function doGet(e) {
  if (e && e.parameter && e.parameter.raw === '1') {
    var rawHtml = HtmlService.createHtmlOutputFromFile('Index').getContent();
    return ContentService
      .createTextOutput(rawHtml)
      .setMimeType(ContentService.MimeType.TEXT);
  }

  var tpl = HtmlService.createTemplateFromFile('Index');
  return tpl
    .evaluate()
    .setTitle('Alex Rivera | Sales Operations & Data Analyst')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
