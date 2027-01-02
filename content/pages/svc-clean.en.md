title: Fix Google Services, Remove Ads and Repair Internet | Fixxxo
desc: Google Play keeps stopping, ads jump up, or Wi-Fi is connected without internet. Simple checks in the right order, most without a box and without losing data.
h1: Google services, viruses and ads, and internet repair
intro: These are the daily jobs, and most need neither a box nor a flash. Work from the harmless step to the strong one, and stop as soon as it runs. A full reset belongs at the end, not at the beginning.

## Google Play services keep stopping
1. Check date, time and time zone. A wrong clock breaks every Google sign-in.
2. Is there free memory? With less than about 1 GB updates fail without a clear message.
3. Clear the cache of Google Play services and Play Store. Then the data, if needed.
4. Uninstall the updates of Play Store and let it update itself.
5. Remove the Google account and add it again. Ask for the password **before** you remove it.

If Play Protect says that the phone is not certified, look at the history: a [converted region](svc-region), an open bootloader or root. Some phones were sold without Google services. What is missing there cannot always be added properly, so tell the customer what his model supports.

## Ads and viruses
An advertisement that covers the home screen nearly always comes from an app that was installed lately, often a lamp, a cleaner or a keyboard.

- Start in safe mode. If the ads are gone, one of the installed apps is to blame.
- Sort the apps by the date of installation, and remove from the newest backwards.
- Look at **Display over other apps**, **Accessibility** and **Device admin apps**. An app you cannot remove is usually entered there. Take the right away, then uninstall it.
- In the browser delete the notifications of unknown sites. Half of the “viruses” are only that.
- Run Play Protect, and turn off installing from unknown sources.

If the ads come back after a reset, they are in the system itself. Flash the [official firmware](svc-flash). If the bank app was open at that time, advise him to change his passwords from another device.

## Connected, but no internet
| Test | If it works | If not |
| Another phone in the same Wi-Fi | The fault is in this phone | The fault is in the router |
| Mobile data instead of Wi-Fi | Reset the Wi-Fi settings | Check APN, balance and [network](svc-network) |
| Private DNS set to off or automatic | That was the cause | Look for a VPN or a data saver |
| Safe mode | An app blocks it | Reset the network settings |

Write down the Wi-Fi passwords before you reset the network settings. They are erased with it.

## Do it from your desk
For these jobs the customer does not have to come, and no desktop has to be shown. Pull the phone over USB with [Fixxxo Share](#download), use ADB to list the newest apps and remove the one that causes trouble, and talk to him in the chat meanwhile. The commands are in [ADB over the internet](adb).

Explain which app it was. A customer who knows why it happened does not come back angry in a week.

? Should I install a cleaner or an antivirus app?
Usually not. Some of them show ads themselves. Play Protect and removed rights are enough for most phones.
? Does a factory reset always help?
Against installed apps, yes. Not against changed firmware, and never without a backup and the owner’s [Google account](svc-locks) at hand.
