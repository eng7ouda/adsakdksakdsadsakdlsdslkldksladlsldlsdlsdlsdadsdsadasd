title: Remote EDL 9008 Connections Explained | Fixxxo Share
desc: What Qualcomm’s 9008 mode is, how to recognise it in Device Manager, why the tool times out over the internet, and what has to be right before you write.
h1: Understanding remote EDL 9008 connections
intro: EDL is the emergency mode of Qualcomm phones. The screen stays black and Windows shows a port named 9008. Over a shared USB port it arrives like any other device, but it is impatient, so your tool has to be ready before the phone is.

## What you see in EDL
The phone looks dead. No logo, no vibration, often no charging sign. The proof is in Device Manager on the PC that has the device:

| Name in Device Manager | Meaning |
| Qualcomm HS-USB QDLoader 9008 with a COM number | EDL, the driver is right |
| QHSUSB__BULK with a yellow mark | EDL, the driver is missing |
| A Qualcomm port with 900E | A diagnostic mode, not EDL |
| Nothing at all | Not in EDL, or the cable |

Ask the customer first what the phone did before it went dark. A phone with an empty battery looks the same.

## Why it times out
In EDL the phone first speaks a very small protocol and waits for a loader, a file made for its chip and often for its maker. It does not wait for ever. Some models stop answering after a short time and have to be started again.

Over the internet a few seconds go by before the port reaches you. So turn the order around:

1. Open your tool and load the files for exactly this model.
2. Set the customer to **Automatic**, so that the port comes without a click.
3. Start the tool, so that it is already waiting for a port.
4. Only now let the customer bring the phone into EDL and plug it in.

If the first attempt fails because Windows was still installing the driver, let him repeat step 4. The second attempt usually shows whether everything fits.

!tech With Automatic the port arrives by itself and shows its COM number

## Check before you write
- **The loader belongs to this model.** One for the same chip from another maker is often refused.
- **You may use it.** Many makers ask for an approved account for EDL. Nothing in a sharing program changes that, and you should not look for a way around it.
- **The file is right.** EDL writes without the questions that Android would ask. A wrong file can turn a small fault into a big one.
- **The line is steady.** Test with a job that only reads, such as the partition list.

Data on the phone may be lost. The owner has to know that and agree before the phone goes into EDL.

## If the phone does not leave EDL
After a good write some phones restart by themselves. Others need the power button held for ten to twenty seconds without the cable. If it returns to 9008 every time, the phone does not find a system that starts, so check the files and not the connection.

> Opening a phone to reach test points is a job for the workbench. Do not ask a customer to do it at home.

? Do I need the 9008 driver at the customer’s?
Not for the work itself, as the port is used on your PC. Install the Qualcomm driver there.
? Is MTK’s BROM mode the same thing?
The idea is similar, but the ports, files and timing are different. BROM shows itself for a shorter time. See [mode changes](mode-changes).
