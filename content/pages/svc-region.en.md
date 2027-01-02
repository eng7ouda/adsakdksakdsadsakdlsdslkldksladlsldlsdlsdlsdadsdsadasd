title: Firmware Downgrade, ROM and CSC Region Change | Fixxxo
desc: When a downgrade is refused, what converting a ROM can break, how Samsung CSC works, and the clean ways to get Arabic on a phone. With a check before writing.
h1: Downgrade, ROM convert, region, CSC and Arabic language
intro: Before you write another version, answer two questions. Does the phone still accept it, and is it made for this hardware? If both are yes, the change is an ordinary flash. If one is no, the phone may refuse to start.

## Why a downgrade is refused
Android has rollback protection. After an update the phone can remember the lowest version it will start, and it then refuses anything older. This is not a fault of your tool, and another tool does not change it.

On Samsung phones you can read it from the build number. The fifth character from the end is the bootloader level, in most models. In **S918BXXU3AWF1** it is the 3. A file with 3 or higher can be written, one with 2 will be refused.

Other makers publish which step back they allow, or give a special package for it. Look there before you download four gigabytes.

## Convert a ROM or a region
Two phones with the same name can be different inside. Radio bands, memory and fingerprint sensor can change with the region. Check in this order:

1. Is the hardware code the same, and not just the name on the box?
2. Is the bootloader locked? Some phones with the wrong region and a locked bootloader stop with a message that this version cannot be installed here.
3. What does the customer lose? Payment apps, updates by themselves, and sometimes a network band.
4. Is there a way back? Keep the file of the original region.

Tell the customer that he may get no automatic updates afterwards. That is the complaint you will hear in three months.

## Change the CSC on a Samsung phone
The CSC holds the settings of a country: language, call recording, network settings, apps. Many models carry several regions in one package, and the phone picks one by the SIM card at the first start. So try the harmless way first:

- Put in the SIM of the country, then do a factory reset with a backup.
- If the region is not in the package, flash the full firmware of a package that contains it.
- Use the plain CSC file for a clean change. HOME_CSC keeps the data and often also keeps the old region.

Either way, count on losing the data.

## Put Arabic on a phone
| Situation | Way |
| Arabic is in the language list | Settings, nothing else |
| It is only missing in some menus | A newer official version |
| The phone is a local edition of another country | A global ROM, if one exists for this hardware |
| No global ROM exists | Arabic keyboard and apps, and tell the customer what stays as it is |

Half-translated ROMs from unknown sources cost more visits than they earn.

## With the phone somewhere else
These jobs run through Fastboot, Download or a box, so they work over a shared USB port. Pull the phone with [Fixxxo Share](#download), read the build number yourself instead of asking for it, and only then choose the file. If a region job needs a certain box, [take it from another shop](gsm-box-sharing) for 30 minutes.

? Is changing the region allowed?
On the owner’s own phone it usually is, but it can end the warranty. Ask the customer to confirm that he knows this.
? Can I downgrade to get an old lock open?
That is no reason to downgrade, and rollback protection exists to prevent it. For a forgotten account read [FRP and screen lock](svc-locks).
