# Google Drive No Auto Download
Keeps Google Drive from automatically downloading from Google Drive download links. This extension simply allows the user to view the item in Google Drive before downloading.

## Supported Browsers:
- Firefox (**MUST BE ONE OF THE FOLLOWING VERSIONS:** ESR, Developer Edition, or Nightly)

## Installation
### Install From Source
1. Ensure Node.js 5.2.0 or later is installed on your machine.
2. Clone this repository.
3. Run `npx web-ext build`
4. Enable untrusted add-ons in Firefox:`about:config` > `xpinstall.signatures.required` > Toggle to `False`.
5. Open `about:addons` > Settings Icon > "Install Add-on from File" in your Firefox browser.
6. Find `google_drive_no_auto_download-X.X.X.zip` in the new `web-ext-artifacts` directory created inside the repository directory.

## Use
Takes effect immediately. Disable the extension from `about:addons`.
