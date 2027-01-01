title: GSM Box Sharing Without a VPN: How It Works | Fixxxo
desc: What a VPN does in box sharing, how a program can work without one, what keeps strangers out, and the cases where a VPN is still the better choice.
h1: GSM box sharing without a VPN
intro: You do not need a VPN if the sharing program brings its own address and its own encryption. A VPN helps when you have many different services to reach, or when your box has to stay inside one private network.

## Why people used a VPN for this
Two PCs in different shops cannot see each other. Each sits behind a router that refuses calls from outside. A VPN puts both PCs into one imaginary local network, and then a simple USB sharing program works as if they were in the same room.

That solves the connection and adds work. Every customer installs the VPN and joins your network, and every customer in it may be able to see the other PCs in it, unless you close that off.

## What replaces it
With Fixxxo Share your PC opens a connection outwards to the server of your subscription, and that server gives it a fixed address. Customers type this address. Nobody opens a port in a router, because nobody calls your router.

| | With a separate VPN | With a fixed address |
| Installed at the customer | The VPN and the sharing program | The Client |
| Customer sees your other PCs | Possible, depends on the setup | No, only the sharing program answers |
| Router settings | Usually none | None |
| When the VPN service has a problem | Sharing stops | Does not matter |
| When the address service has a problem | Does not matter | Sharing stops |

Both ways depend on somebody’s server. The last two lines are the honest difference: you choose whose.

## The address is public. Is that safe?
Anyone who has the address can knock. What matters is what happens then:

1. A new PC waits until you accept it, and sees no list of boxes before that.
2. Each customer’s PC keeps its own key and proves who it is on every connection. Somebody who types the same name from another PC is a new customer to you.
3. The connection between you and each customer is encrypted.

So treat an old customer who suddenly asks for approval again with care. It can be a new PC or a new Windows, and it can be somebody else. Call before you press accept.

## When a VPN is still right
- You share between your own shops and already run a VPN for the cash desk or cameras.
- A device must never be reachable from outside your network, for instance because of a contract.
- You need more than USB: files, printers and cameras as well.

## Change from a VPN in one evening
1. Keep the VPN as it is. Install the new program beside it and [download the Client](#download) on one customer’s PC.
2. Close the old sharing program before you test, because two of them can fight over one box. [Why that happens](usb-conflicts).
3. Share one box for a few days.
4. Move the others, then remove the VPN where nobody needs it.

? Is it faster without a VPN?
Sometimes. It depends on the way the data takes, not on the word VPN. Try both with the same box at the same hour.
? Do I need a fixed IP from my internet company?
No. The address comes with the subscription and stays the same when your own IP changes.
