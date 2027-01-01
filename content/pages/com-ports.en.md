title: COM Port Problems in Remote USB Sharing | Fixxxo Share
desc: The phone arrives but has no COM number, the number changes, or the tool says the port is busy. Causes and fixes for shared serial ports in Windows.
h1: How to diagnose COM port problems in remote USB sharing
intro: A COM number is given by the PC that receives the device, not by the one it is plugged into. So look for the fault on the receiving side first: a missing driver, a number that the tool cannot use, or another program that holds the port.

## Four problems, four places to look
| Problem | Look at |
| The device arrives without a COM number | Its driver on the receiving PC |
| There is a number, the tool does not list it | How high the number is |
| The tool says access denied or port in use | Another program |
| The number appears and is gone in seconds | The phone’s mode |

## No COM number at all
Not every device should have one. ADB and Fastboot use no COM port. A phone in MTK or EDL mode usually does, and many boxes do too.

If it should have one, open Device Manager. Under **Ports (COM & LPT)** there has to be an entry for the device. Under **Other devices** with a yellow mark means that the driver is missing on this PC. Under **Universal Serial Bus devices** or **libusb** means that a tool has given the device another driver. Then the tool that did it works, and the ones that expect a COM port do not.

!tech The COM number beside each phone in Fixxxo Share, as Windows gave it

## The number is too high
Windows remembers a number for every device it has seen, and with sharing it sees many. After some months new devices get COM27 or COM43. Some old tools only offer a short list, often up to COM9 or COM16.

1. Open the port’s properties, then Port Settings, then Advanced.
2. Choose a low number under COM Port Number. “In use” often means only reserved for a device that is not here now.
3. Take the device again and open the tool.

Be careful when two devices could be connected at the same time. Do not give both the same number.

## Access denied
One program at a time can open a COM port. Close the tool you tried before, including its icon beside the clock. Look for the phone maker’s PC suite and for terminal programs. A tool that crashed can keep the port until you end it in Task Manager.

## The port comes and goes
An MTK phone without a working system shows its first ports for a few seconds only. That is how the phone works and not a fault. Start your tool first and let it wait, set the customer to **Automatic**, and then ask for the phone to be plugged in. The first time can fail, because Windows is still installing the driver. Try a second time before you change anything. More on this in [what happens when a phone changes mode](mode-changes).

? Is the COM number the same at the customer?
No, and it does not matter. While the phone is with you, the customer’s Windows does not use it.
? Can I share a built-in serial port without USB?
Not with Fixxxo Share. It shares USB devices. A USB to serial cable is such a device, and its port appears on the other PC.
