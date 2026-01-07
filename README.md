# Google Drive No Auto Download
Keeps Google Drive from automatically downloading from Google Drive download links. This extension allows the user to view the item in Google Drive before downloading.

## Supported Browsers:
- Firefox (**MUST BE ONE OF THE FOLLOWING VERSIONS:** ESR, Developer Edition, or Nightly)

## Installation
### Install from Release
1. Download `google_drive_no_auto_download-X.X.X.zip` from the "Releases" section of the [Github page](https://github.com/tux-76/google-drive-no-auto-download)
2. Enable untrusted add-ons in Firefox:`about:config` > `xpinstall.signatures.required` > Toggle to `False`
3. Open `about:addons` > Settings Icon > "Install Add-on from File" in your Firefox browser
4. Open `google_drive_no_auto_download-X.X.X.zip`

### Install From Source
1. Ensure Node.js 5.2.0 or later is installed on your machine
2. Clone this repository, change into the repository directory
3. Run `npx web-ext build`
4. Enable untrusted add-ons in Firefox:`about:config` > `xpinstall.signatures.required` > Toggle to `False`
5. Open `about:addons` > Settings Icon > "Install Add-on from File" in your Firefox browser
6. Open `google_drive_no_auto_download-X.X.X.zip` found in in the new `web-ext-artifacts` directory

## Use
Takes effect immediately. When needed, disable the extension from `about:addons`.

## To Add
- Fix download link not being intercepted when there is a change of URL option order.
