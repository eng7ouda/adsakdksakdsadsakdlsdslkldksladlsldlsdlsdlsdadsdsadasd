// Everything that changes with a release: links, prices, versions and sizes. Texts are in i18n/<language>.json.
const wa = (text) => 'https://wa.me/201124825067?text=' + encodeURIComponent(text);
const folder = 'https://drive.google.com/drive/folders/1yKOGQNR347JGIAxy3UJVMV4KC6ubQyv8';

export const site = 'https://ip.fixxxo.com/';
export const checked = '2026-12-31';
export const links = {
  telegram: 'https://t.me/+ITNEx6EZ0lk1NDdk', facebook: 'https://www.facebook.com/fixxxo', whatsapp: 'https://wa.me/201124825067',
  feedback: wa('My experience with Fixxxo Share was '), feedbackAr: wa('تجربتي مع Fixxxo Share كانت '),
  reseller: wa('Hi, I want to become a Fixxxo reseller'),
};
// `download`: null means that there is no public file, and the button orders on WhatsApp instead.
export const programs = {
  client: {name: 'Fixxxo Share Client', download: folder, version: '6.9', size: '27 MB', shot: 'choose'},
  tech: {name: 'Fixxxo Share Technician', price: 20, order: wa('Fixxxo Share 20$\n1100 جنيه مصري'), download: folder, version: '6.9', size: '138 MB', shot: 'tech'},
  server: {name: 'FIXXXO SHARE SERVER', price: 50, order: wa('FIXXXO SHARE SERVER (24 hours, Windows) 50$'), download: null, version: '6.9', size: '', shot: 'server'},
  mac: {name: 'FIXXXO SHARE SERVER for Mac', price: 50, order: wa('Please tell me when FIXXXO SHARE SERVER for Mac is available.'), download: null, version: '', size: '', shot: 'mac'},
};
export const sources = [['USB Redirector', 'https://www.incentivespro.com/usb-redirector.html'], ['USB Redirector Technician Edition', 'https://www.incentivespro.com/helps/usb-redirector-technician/terminology.htm'], ['VirtualHere', 'https://www.virtualhere.com/purchase'], ['EasyFind', 'https://www.virtualhere.com/easyfind']];
// The first one is the default and stands in for every missing text. Pictures of the programs exist in English and Arabic.
export const languages = [['en', 'English'], ['ar', 'العربية'], ['zh', '简体中文'], ['es', 'Español'], ['hi', 'हिन्दी'], ['fr', 'Français'], ['pt', 'Português'], ['ru', 'Русский'], ['id', 'Bahasa Indonesia'], ['bn', 'বাংলা']];
