title: Remote USB Works on Hotspot but Not on Router | Fixxxo
desc: The same PC connects through a phone but not through the router. Test the port with one command, then check DNS, packet size, filters and the firewall in order.
h1: Remote USB works on a mobile hotspot but not on the router
intro: Good news: your PC, the program and the device are fine, because they just worked. Something in the router or at the internet company stops the connection. One command shows whether it is blocked or only disturbed.

## First: on which side?
Ask the customer and yourself the same question: who was on the hotspot when it worked? Test that side only. If changing the customer’s connection helped, nothing in your own router needs to be touched.

## Step 1: is the address reachable?
Open PowerShell on the PC that fails, while it is connected to the router. An address looks like 198.51.100.20:32253. Write the part before the colon and the part after it:

`Test-NetConnection 198.51.100.20 -Port 32253`

Look at the last line of the answer.

| Hotspot | Router | Meaning |
| True | False | The router or the internet company blocks this port. Go to step 2 |
| True | True | The way is open but the connection breaks later. Go to step 3 |
| False | False | The technician’s program is not online, or the address is wrong |

## Step 2: the port is blocked
1. Restart the router and test again. It costs two minutes.
2. Look in the router for a firewall level, parental control, or a guest network. Guest networks and school or company networks often allow only web pages.
3. Look for a list of allowed or blocked ports. The port after the colon must be allowed for connections **going out**. Nothing has to be opened for connections coming in, so port forwarding does not help here.
4. If the router shows nothing, call the internet company and ask whether they block outgoing connections on that port.

## Step 3: it connects and then breaks
The usual cause is the size of the packets. Some lines, above all DSL, carry slightly smaller ones, and a wrong setting loses the large packets while the small ones pass. Then the session opens, the device even appears, and the first large transfer stops.

Test it in a Command Prompt:

`ping -f -l 1472 8.8.8.8`

If the answer says that the packet needs to be fragmented, lower the number until it passes. Add 28 to the largest number that passes. That sum is the right MTU for the router’s internet settings. Write down the old value before you change it.

## Step 4: the PC treats the two networks differently
Windows calls each network Public or Private, and an antivirus with its own firewall may do the same. A router marked Public can have stricter rules than your hotspot. Compare both in the network settings. Do not turn the firewall off. Allow the program in it.

## If you need to finish a job now
Use the hotspot and keep an eye on the data. A full ROM can use several gigabytes. Keep the phone that gives the hotspot on its charger and near the PC, and do not take calls on it.

? Does a VPN solve it?
Often, because everything then goes through one port that is open. It adds delay, so treat it as help for today and still look for the cause.
? Two shops use the same company and only one has the problem. Why?
Routers of the same company can have different settings or versions. Compare the two routers, starting with the firewall and the MTU.
