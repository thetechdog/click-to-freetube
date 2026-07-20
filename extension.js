browser.action.onClicked.addListener((tab) => {

  if (tab.url && (tab.url.includes("youtube.com/watch") || tab.url.includes("youtube.com/shorts"))) {
    freeTubeUrl = `freetube://${tab.url}`;
    browser.tabs.update(tab.id, { url: freeTubeUrl });
    browser.notifications.create({
      type: "basic",
      iconUrl: "icons/c2ft.svg",
      title: "Click to FreeTube - Video opened",
      message: "The video at " + tab.url + " has been opened in FreeTube.",
    });
  }

  else {
    browser.notifications.create({
      type: "basic",
      iconUrl: "icons/c2ft.svg",
      title: "Click to FreeTube - Not a YouTube video",
      message: "The current page is not a YouTube video. Please navigate to a YouTube video page and try again.",
    });
  }

});