title: Fix Conflicts Between USB Sharing Programs | Fixxxo
desc: Two USB sharing programs on one PC can block each other even when one is closed. Find what is installed, decide what stays, and remove the rest cleanly.
h1: How to fix conflicts between USB sharing programs
intro: Keep one USB sharing program on each PC and remove the others properly. Closing a program is not enough, because its driver stays loaded and still stands between Windows and your devices.

## Why closing it does not help
A sharing program has to catch a USB device before Windows gives it to its usual driver. To do that it installs a driver of its own, and some of them start with Windows. Two such drivers want the same device. One wins, and the other program reports that the device is busy, missing or cannot be shared.

## Signs of a conflict
- The device is in Device Manager but not in the sharing program’s list.
- It can be shared once after a restart and then never again.
- The program says that another program is using the device, and you have closed everything.
- The trouble began on the day you installed something new.

## What to look for
Open Settings, then Apps, and go through the list on **both** PCs. These belong to the kinds that can get in the way:

| Kind | Examples |
| USB over network | USB Redirector, VirtualHere, USB Network Gate, FlexiHub, Donglify, FabulaTech |
| USB filters | UsbDk, USBPcap |
| Virtual machines | VirtualBox or VMware, while a guest is set to take USB devices |
| Phone suites | The maker’s PC suite that opens by itself when a phone arrives |

Being on this list does not make a program bad. It only should not handle the same device at the same time.

## Clean up in the right order
1. Unplug the boxes and phones, and close their tools.
2. Write down what you find before you remove anything. A repair tool may need UsbDk, for example.
3. Remove the sharing programs you do not use with their own uninstallers, one after another.
4. Restart once at the end, with Restart and not with Shut down.
5. Plug in one box and test before you connect the rest.

In Fixxxo Share Technician the **Drivers** page lists the USB sharing programs it finds on your PC. Remove the tick from everything you want to keep, and it starts the uninstallers of the rest and tells you if a restart is needed. UsbDk and USBPcap are not ticked from the start, because some tools need them. The page works on your own PC. At a customer’s, go through the steps above with him.

## If you need two programs
Some shops must keep a second program for one old customer. Put it on another PC. If that is not possible, never let both hold the same device, and restart between them.

? Do two tools for the same box count as a conflict?
Yes, a small one. Only one program can hold a dongle at a time, so close the first tool fully, including its icon beside the clock.
? Will I lose my licenses when I remove a sharing program?
That depends on the program. Look in its account or help for a way to release the license, and do that before you uninstall it.
