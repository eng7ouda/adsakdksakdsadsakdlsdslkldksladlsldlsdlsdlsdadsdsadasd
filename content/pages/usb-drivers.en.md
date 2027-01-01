title: USB Sharing Driver Problems in Windows Solved | Fixxxo
desc: Two kinds of drivers are needed to share a USB device. Learn which one is missing, what codes 10, 28, 39, 43 and 52 mean, and how to repair each safely.
h1: How to troubleshoot USB sharing driver problems
intro: Sharing needs two kinds of drivers. The sharing driver carries the device between the PCs, and the device’s own driver makes it work at the other end. Find out which of the two is failing, and you have done half of the repair.

## Which driver is it?
Open Device Manager on the PC that receives the device and take the device once.

- **Nothing new appears:** the sharing driver, on one of the two PCs.
- **Something new appears with a yellow mark:** the device’s own driver, on the receiving PC.
- **Everything looks fine and the tool still complains:** neither. Look at [why some tools refuse sharing](tools-reject).

## The codes you will meet
Open the device’s properties to read the code.

| Code | In plain words | What to do |
| 28 | No driver is installed | Install the maker’s driver on this PC |
| 10 | The driver is there but could not start the device | Unplug, try another port, then reinstall the driver |
| 39 | The driver’s file is damaged or blocked | Reinstall the driver; check whether Windows security blocked it |
| 43 | The device reported a fault | Test it with a cable on another PC |
| 52 | Windows does not accept the driver’s signature | Get a newer driver from the maker |

About code 52: some guides tell you to switch off signature checks or Secure Boot. That opens the PC for every other unsigned driver as well. An up-to-date driver from the maker is the better answer, and on a customer’s PC it is the only one.

## Repair the sharing driver
In Fixxxo Share both programs have a **Drivers** page. It shows the two Fixxxo USB drivers, one that sends devices and one that receives them, and what state each is in.

1. Finish or close every session. The page does not change a driver while somebody is connected.
2. Press **Repair** beside the driver that is not working.
3. Restart the PC if the page asks for it. Choose Restart, because Shut down keeps parts of Windows from before.
4. If repair does not help, remove the driver and install it again from the same page.

Mouse and keyboard can stop for a few seconds while this runs. That is normal, so warn the customer.

## Repair the device’s own driver
- Download it from the maker’s site, not from a page that collects drivers.
- Unplug the device before you install, and plug it in when the installer says so.
- If an older version keeps coming back, open Device Manager, uninstall the device and tick the box that also deletes its driver. Then install the new one.
- For a phone you need the driver of its present mode. ADB, Fastboot, Samsung Download and [EDL](edl) are different devices to Windows.

## When drivers broke after you installed a tool
Repair tools sometimes add a filter that stands in front of all USB devices. Think about what was installed on the day the trouble began, on both PCs. The article on [conflicts between sharing programs](usb-conflicts) shows how to find it.

? Do I need the phone’s driver at the customer’s PC?
Usually not. The phone works on your PC, so its driver belongs there. The customer only needs the sharing driver, which the Client installs.
? Should I use a driver updater program?
No. It can replace a working special driver with a general one. Change one driver at a time, so that you know what helped.
