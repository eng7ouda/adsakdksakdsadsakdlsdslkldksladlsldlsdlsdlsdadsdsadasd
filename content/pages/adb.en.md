title: How to Use ADB Over the Internet Safely | Fixxxo Share
desc: Run adb on a phone in another city: why port 5555 must never face the internet, how sharing the USB port works instead, and what each adb devices state means.
h1: How to share an ADB connection over the internet
intro: Share the phone’s USB port and run adb on your own PC, where the phone then appears in adb devices as usual. Do not open ADB’s network port to the internet, because anyone who finds it can try to control the phone.

## Three ways, and which to use
| Way | Good for | Problem |
| USB port sharing | Repair work at a customer’s | Needs a PC at the customer’s |
| Wireless debugging | A phone in the same Wi-Fi | Made for a local network, not for the internet |
| adb tcpip with an open router port | Nothing you should do for a customer | The phone is open to strangers |

The third appears in many guides. It saves one program, and it leaves a door open on a phone that is not yours. Many customers forget to close it.

## Share the port
1. Close adb on the customer’s PC, if he has it. `adb kill-server` does it. A running adb server there holds the phone.
2. He turns on Developer options and USB debugging on his phone.
3. He [sends the USB port](customer-port), you accept him and the phone arrives.
4. On your PC run `adb devices`.
5. The phone asks whether it trusts this computer, and that means **your** computer. He has to press Allow, so stay in touch with him.

Your PC needs the platform tools and the phone’s ADB driver. His PC needs neither.

## What adb devices tells you
| State | Meaning | Next step |
| device | Ready | Work |
| unauthorized | The question on the phone is not answered | He unlocks the phone and presses Allow |
| offline | adb sees it and gets no answer | `adb kill-server`, then `adb devices` again |
| Nothing in the list | No driver, no debugging or no phone | Look in Device Manager on your PC |

If the question does not come, he can choose **Revoke USB debugging authorizations** in Developer options and turn debugging off and on again.

## Do it well over a distance
- **Test with something small.** `adb shell getprop ro.product.model` answers at once if all is well.
- **Large files take time.** Sending to the phone uses your upload, and reading from it uses his. [Do the sum first](usb-slow).
- **After adb reboot** the phone leaves and returns by itself. Wait, and check with `adb devices` before the next command.
- **Several phones connected?** Use `adb -s` with the serial number, so that a command never reaches another customer’s phone.

## Afterwards
Ask the customer to turn USB debugging off again, or to revoke the authorizations. Your PC stays trusted until he does. It is a small thing, and customers notice it.

> ADB can read messages, pictures and accounts. Read only what the repair needs, and say so before you start.

? Does ADB work if the screen is broken?
Only if that phone had already trusted the PC and debugging was on. The question on the screen cannot be skipped, and we do not offer a way around it.
? Does wireless debugging work through Fixxxo Share?
It is not needed. Fixxxo Share carries the cable connection, so normal USB debugging is enough.
