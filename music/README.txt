OPTIONAL — your own music goes here.

The site already has a built-in Happy Birthday melody (generated in the browser,
no file needed). To use a real recording instead:

1. Put the file here, e.g.  music/happy-birthday.mp3
2. Open assets/js/config.js and set:

   music: {
     songFile: "music/happy-birthday.mp3",
     ambientFile: "music/our-song.mp3",   // plays during the "us" chapter
     ambientVolume: 0.35,
   }

Use .mp3. Keep each file under about 5 MB.
