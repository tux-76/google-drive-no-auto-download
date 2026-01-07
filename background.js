console.log("'Google Drive No Auto Download' Loaded!");

// https://drive.google.com/uc?export=download&id=ID
chrome.webRequest.onBeforeRequest.addListener(
    function (details) {
        if (details.url.startsWith("https://drive.google.com/uc?export=download")) {
            const params = new URLSearchParams(details.url);
            const redirectUrl = `https://drive.google.com/file/d/${params.get('id')}`;
            console.log("Redirecting", details.url, "to", `https://drive.google.com/file/d/${params.get('id')}`);

            return {
                redirectUrl: redirectUrl
            }
        } else {
			console.log("Warning: Request intercepted but URL is incorrect.");
		}
    },
    {
		urls: ["*://drive.google.com/uc*"],
        types: ["main_frame", "sub_frame", "other"]
    },
    ["blocking"]
);
