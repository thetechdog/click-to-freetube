browser.action.onClicked.addListener((tab) => {

  if (tab.url && (tab.url.includes("youtube.com/watch") || tab.url.includes("youtube.com/shorts/"))) {
    freeTubeUrl = `freetube://${tab.url}`;
    browser.tabs.update(tab.id, { url: freeTubeUrl });
    browser.notifications.create({
      type: "basic",
      iconUrl: "icons/c2ft.png",
      title: "Click to Freetube - Video launched",
      message: "The video " + tab.url + " has been launched in FreeTube.",
    });
  }

  else {
    browser.notifications.create({
      type: "basic",
      iconUrl: "icons/c2ft.png",
      title: "Click to Freetube - Not a YouTube video",
      message: "The current page is not a YouTube video. Please navigate to a YouTube video page and try again.",
    });
  }

});
