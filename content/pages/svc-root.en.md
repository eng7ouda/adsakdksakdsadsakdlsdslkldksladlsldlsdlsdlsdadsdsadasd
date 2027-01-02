title: Bootloader Unlock, Relock, Root and Unroot | Fixxxo
desc: What unlocking a bootloader erases, why relocking a changed phone can kill it, how root is removed cleanly, and what to tell the owner before you begin.
h1: Bootloader unlock and relock, root and unroot
intro: Unlocking the bootloader opens the phone for other systems and erases everything on it. Root is built on top of that. Both can be undone, but only in the right order: first the original firmware, then the lock.

## Ask why first
Many customers ask for root and need something else. Write down the real wish:

- **Remove ads or bundled apps:** works without root in most cases. See [ads and internet](svc-clean).
- **A full backup:** the maker’s own backup is usually enough.
- **Another system on an old phone:** here an unlocked bootloader is right.
- **Banking or work apps must run:** then root is the wrong choice. Many of them refuse such a phone.

## Unlock the bootloader
Only the maker’s procedure counts. Some open it with a switch in Developer options and a Fastboot command. Some ask for an account and a waiting time. Some do not allow it at all, and then the honest answer is no.

1. Save the customer’s data. Every change of the lock erases the phone.
2. Save the [network partitions](svc-network) as soon as your tool can read them.
3. Let him remove his Google account and screen lock himself.
4. Unlock in the maker’s way, and let the phone start completely once.

The phone then shows a warning at each start. That is normal and cannot be switched off properly, so tell him beforehand. On Samsung phones a fuse for Knox is set for ever, and Samsung Pay and Secure Folder are gone even if you later restore everything.

## Root
Use the phone’s own boot file, taken from the exact build installed on it. A file from another build is the usual reason for a boot loop after root. Keep the original next to it. That file is your way back.

## Unroot
1. Remove the modules and the root app with its own uninstall function.
2. Write the original boot file of the installed build.
3. If an app still complains, flash the full official firmware.

## Relock
This is the step that kills phones. A locked bootloader only starts a system with the maker’s signature. If one partition is still changed, the phone stops after the lock, and then it cannot be unlocked again without a working Android.

| State | Relock? |
| Official firmware for this region, flashed completely, starts well | Yes, and the data is erased again |
| Custom recovery or root still there | No |
| Region was converted | No, not before the original region is back |

## The remote way
All of this is Fastboot and ADB work, so a shared USB port is enough. With [Fixxxo Share](#download) the phone stays at the customer’s and your tools on your PC. He has to press the volume and power buttons himself when the phone asks for a confirmation, and that is good: the owner decides on his own phone. Read [remote Fastboot](fastboot) first.

? Does unlocking the bootloader remove an account lock?
No. The account is asked for again after the reset.
? Will updates still arrive?
On a rooted phone they often fail or remove the root. Plan to update by hand.
