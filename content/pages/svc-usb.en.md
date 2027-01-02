title: Phone Not Detected by PC: USB and ADB Repair | Fixxxo
desc: The phone charges but the PC does not see it, or ADB stays empty. Find out in ten minutes if it is the cable, the socket, a setting, the driver or the board.
h1: Phone not detected by the PC: USB and ADB repair
intro: Swap the cable, then the PC, then the phone, one at a time. In ten minutes you know which of the three is at fault. Only when the cable and the PC are proven good is it worth looking at drivers, settings and finally the phone’s socket.

## Listen and look
Plug in the phone with Device Manager open.

| What happens | Meaning |
| No sound, no charging | Cable, socket or board |
| Charges, no sound | A cable that only charges, or dirty data contacts |
| Sound, and “Unknown USB device” | Bad contact, or a fault in the socket |
| Sound, yellow mark | [The driver is missing](usb-drivers) |
| All fine, but no files | The phone is set to charge only |
| All fine, but ADB is empty | Debugging is off or not allowed |

## Clean the socket before you replace it
Dust from a pocket is pressed into the bottom of a USB-C socket until the plug no longer goes all the way in. Turn the phone off, take a wooden or plastic pick and a light, and lift the dust out. If the plug then clicks again, you have earned a happy customer in two minutes.

If the plug wobbles or works in one direction only, the socket or its board has to be changed.

## Settings on the phone
1. Pull down the notifications and choose **File transfer** instead of charging.
2. Turn on USB debugging in Developer options, if you need ADB.
3. Choose the default USB configuration there, so that the phone does not fall back to charging.
4. Look for a setting that blocks USB while the phone is locked. Unlock the phone before you plug it in.

## ADB stays empty
- `adb kill-server`, then `adb devices`. Two programs with their own adb versions often fight each other.
- Choose the driver by hand: in Device Manager take Android ADB Interface.
- Revoke the authorisations on the phone and allow your PC again.

The states and what they mean are in [ADB over the internet](adb).

## Is it the PC or the phone? Ask a colleague
This is where sharing helps you find the fault. Let the customer plug the phone into his PC and [pull the port](customer-port) to yours. If it appears there and works, his cable, socket and phone are good, and only the tools or drivers on his PC were wrong. Then you may as well go on with the repair from your own PC.

If nothing arrives, the fault is on his side before the program: the cable, the socket or the phone. No driver on your PC will change that, and he should bring the phone.

!plug The customer’s screen waits until Windows really sees the phone

## When it is the board
If a good cable, a clean socket and two PCs do not help, and the phone is not found in Fastboot or Download either, the data lines or the charging chip are suspect. Fix that before you plan any software work, as every other service in this guide depends on this port.

? The phone is seen in Fastboot but not in Android. Why?
Then the port and the cable are good. Look at the settings, the driver or the Android system itself.
? Which cable should I buy for the shop?
A short one from a known maker, marked for data. Keep one aside that only you use, for testing.
