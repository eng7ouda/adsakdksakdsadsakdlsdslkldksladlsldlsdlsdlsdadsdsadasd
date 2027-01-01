title: Remote Fastboot USB Access for Technicians | Fixxxo
desc: Use fastboot on a customer’s phone over the internet: why it vanishes after adb reboot bootloader, the right driver, safe first commands and large images.
h1: Remote Fastboot access over a shared USB port
intro: Fastboot works over a shared USB port once your PC has the Fastboot driver and the phone’s new connection is picked up after the restart. Begin with commands that only read, and write only when two of them in a row have answered cleanly.

## Why the phone disappears first
ADB belongs to the running Android. Fastboot belongs to the bootloader that runs before it. When you send `adb reboot bootloader`, the phone leaves USB completely and returns as another device with another ID. For Windows a new phone has been plugged in.

Three things have to happen, in this order:

1. The customer’s PC sees the new device and the sharing program picks it up. Fixxxo Share looks for it for 90 seconds.
2. Your Windows gives it the Fastboot driver. This is a different one from the ADB driver.
3. `fastboot devices` shows a serial number.

If step 3 stays empty, look at Device Manager. **Android Bootloader Interface** is what you want to see. A device named Android or Fastboot with a yellow mark needs the maker’s driver or Google’s USB driver, on your PC.

## First commands, in this order
| Command | Why |
| `fastboot devices` | Is it there? |
| `fastboot getvar product` | Is it the right phone? |
| `fastboot getvar all` | Does a longer answer arrive complete? |

Compare the product with the file you are about to write. Over a distance you cannot pick up the phone and look at the label, so this line replaces your eyes. Some phones refuse getvar all. Then repeat the second command a few times.

## Fastboot and fastbootd
Phones that came with Android 10 or later often have a second mode, called fastbootd. It looks like a menu on the phone, and system partitions are written there. Tools change to it with `fastboot reboot fastboot`. The phone leaves and returns once more, and may need its driver once more. If a job stops halfway with “waiting for any device”, this change is the usual reason.

## Writing over the internet
- Large images are sent in pieces. The phone writes each one and then asks for the next, so short pauses are normal.
- Your upload sets the pace. [Calculate the time](usb-slow) and tell the customer.
- Write small partitions first. If a small one fails, a large one will not succeed.
- Do not let anyone touch the cable, and keep his PC from sleeping.

> A phone with a locked bootloader refuses to write. Unlocking it is done by the owner with the maker’s own procedure, it erases the phone, and some makers do not offer it. Fixxxo Share does not change that.

## When you are finished
Send `fastboot reboot`, wait until the phone is back in Android, and let the customer try a call and the camera while he is still connected. It is easier to go back now than tomorrow.

? Can the customer start Fastboot with the buttons?
Yes. Ask him to hold the buttons for his model while the phone starts. The result is the same as the adb command.
? Does a USB 3 port matter?
Some older phones have trouble with Fastboot on USB 3 ports. If commands hang, let the customer try a USB 2 port.
