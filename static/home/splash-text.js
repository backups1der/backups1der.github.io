var splashPool = [
  'Written fresh from Neovim!',
  'Contents written by a <del>16</del>17-years-old Turkish random, that did not sleep until 3 AM',
  'Ananas duck!',
  '— ⇐ This is a human\'s em-dash',
  'Put ananas in Your Gananas and Janana<br>Wananas',
  'Uses Penguin OS',
  'Sponsored by <a href="bbs/2026-09-09t20-05-20z">VLC Media Player PaRappa</a>',
  'Consumer friendly',
  '[[Insert a quote here]]',
  'oooh, randomly picked quotes',
  'Powered by StackOverfow, StackOverflow and more StackOverflow',
  'Also visit <a href="https://daudix.one">daudix.one</a>',
  '<a href="https://youtu.be/fhfq6VNGfA8">...barabbuh... the rabbuh...</a>',
  'GitHub (Pages) is up.',
  '<code>http://localhost:1111</code>',
  'Funny text goes here... heyy wait a minute-',
  'Add my <a href="#badges">88x31</a> too.',
  'Santaa andagii',
  'Your Windows key broke and you\'re stuck on Linux? Get a Linux key to solve all of your issues! (yes a clanker seroiusly wrote this, i kid you not)',
  'We need a mainstream, HTML5-first desktop environment that\'s not sloppy.',
  '1 like = 1 UEFI Recep toplama rehberi',
  'i caca',
  '...This whole thing feels like you\'re on a high shovel, doesn\'t it?',
  'Ey, it\'s <span class="rainbow">[■anins1der]</span>',
  'Lorem ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, sint. Aut deserunt eos dolore voluptates porro quaerat voluptatum neque consequuntur dolorem expedita dicta, deleniti accusantium tempore accusamus cumque est veritatis optio qui asperiores libero maiores harum.',
  'why does my laptop makes Xiaomi\'s charger plug in SFX when I start to charge my laptop bruh',
  'ugh',
  '<strong class="title"><a href="https://youtu.be/qy_9w_c2ub0">INNOVATION IS SAD</a><br>CREATIVITY IS FUEL<br>BOREDOM IS FULL</strong>',
  'Loading a splash text... if you have JavaScript. You do have JavaScript enabled.',
];
// NOTE: Make a reference to this:
// '<strong class="title">MANKIND IS DEAD<br>BLOOD IS FUEL<br>HELL IS FULL</strong>',

// const splash = Math.floor(Math.random() * splashPool.length)      // picks an index number



const splash  = splashPool[~~(Math.random() * splashPool.length) | 0];      // picks an item from the array
document.getElementById("splash-text").innerHTML=splash;
