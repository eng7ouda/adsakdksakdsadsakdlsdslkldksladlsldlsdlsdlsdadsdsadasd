title: Shared GSM Dongle Not Detected? Find the Cause in Order
desc: The dongle works on your PC but not on the customer’s. Check Windows, the driver, other sharing programs and the tool itself, in the order that saves time.
h1: Why is my shared GSM dongle not detected?
intro: First find out who does not see it: Windows or the tool. If Device Manager on the customer’s PC shows the dongle without a warning, the sharing works and the cause is in the tool or its driver.

## Step 1: look in Device Manager
Take the dongle on the customer’s PC, press Win + X and open Device Manager.

| What you see | What it means | Go to |
| Nothing changes when the dongle is taken | The device does not arrive | Step 2 |
| A device with a yellow warning sign | It arrives, but its driver is missing or fails | Step 3 |
| The dongle, with no warning | Windows is content, the tool is not | Step 4 |

!taken The box is at the customer now, and the time is running

## Step 2: the device does not arrive
1. Give it back and try it on the PC where it is plugged in. If it fails there too, the problem is the dongle, the cable or the port.
2. Close the tool on the owner’s PC. A program that is using the dongle can keep hold of it.
3. Look for other USB sharing programs on both PCs and remove the ones you do not need. Two of them can fight for one device.
4. Try another USB port, then restart that PC.

Some repair tools install a USB filter driver, such as UsbDk or USBPcap. It sits in front of every USB device and can keep a sharing program from taking it. If the trouble started after you installed a new tool, that is a good place to look.

## Step 3: Windows shows a warning
- Install the dongle’s own driver on the customer’s PC. The driver on your PC does not travel with the dongle.
- Many dongles are smart card readers. Open Services in Windows and check that Smart Card is running.
- Open the properties of the device and read the code. Code 28 means that no driver is installed. Code 10 means that the device could not start.

## Step 4: Windows sees it, the tool does not
1. Close the tool completely, then open it after the dongle has arrived.
2. Use the same version of the tool that works on your own PC.
3. Try the dongle with its cable in the customer’s kind of PC, if you can. That tells you whether sharing is the cause at all.

If it works by cable and fails only when shared, the tool may be checking how the dongle is connected. That is the maker’s decision. Fixxxo Share does not hide the sharing, so such a dongle has to be used where it is plugged in. Ask the maker whether they offer remote use.

> Do not turn off Windows protections on a customer’s PC to make a dongle appear. It leaves their computer open to more than your driver.

## When you ask for help
Send these four things and you will get an answer sooner: the name of the dongle, what Device Manager shows, the message in the tool, and whether it works by cable. Our support is [on WhatsApp](#support).

? It worked yesterday. What changed?
Look for a Windows update, a new version of the tool, or a newly installed repair program on either PC.
? Can a slow connection make a dongle disappear?
Yes. Tools wait only a short time for an answer. If the dongle appears and then drops, try another connection before you change drivers.
