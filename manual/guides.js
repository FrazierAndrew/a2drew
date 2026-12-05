{
  const step = (title, text) => ({ title, text });
  const source = (title, url) => ({ title, url });
  window.GUIDES = [
    {
      id: "hiking", title: "Climb mountains", category: "Explore",
      description: "Pick a Heber-area trail by distance, trailhead, and how much climbing you want.",
      research: {
        "title": "Which climb is worth the drive from Heber?",
        "lead": "For a short December outing, start at Rock Cliff if the park confirms access and usable footing. For a view over your own valley, choose Dutch Hollow when the trail is firm. Save Bald Mountain for an open-highway day in summer. The short mileage there hides the biggest climb on this list.",
        "sections": [
          {
            "title": "Choose by the day you have",
            "columns": [
              "Route and trailhead",
              "Published distance",
              "What you get"
            ],
            "rows": [
              [
                "Three Rocks · Rock Cliff",
                "0.7 mi round trip",
                "150 ft of elevation change. A short test of your climbing pace with a boardwalk option nearby."
              ],
              [
                "Keetley or Wada Way · Ross Creek",
                "1.69 or 1.85 mi loop",
                "A continuous walk from the north arm of Jordanelle. Pick one signed loop and return to the same lot."
              ],
              [
                "Heber Valley Overlook · Dutch Hollow",
                "2.3 mi loop in the valley guide",
                "A valley viewpoint and multiple junctions. The local guide estimates about an hour in ordinary conditions."
              ],
              [
                "Bald Mountain · SR‑150 above Kamas",
                "Budget for 4 mi round trip",
                "A summit at 11,943 ft with roughly 1,300 ft of climbing. Exposed upper terrain makes the forecast important."
              ]
            ],
            "refs": [
              [
                "Jordanelle trail measurements",
                "https://stateparks.utah.gov/parks/jordanelle/things-to-do/"
              ],
              [
                "Heber Valley route directory",
                "https://www.gohebervalley.com/Trails/"
              ],
              [
                "Visit Utah summit route",
                "https://www.visitutah.com/articles/hike-bald-mountain"
              ]
            ]
          },
          {
            "title": "Rock Cliff and Ross Creek use different entrances",
            "paragraphs": [
              "For Three Rocks, navigate to Rock Cliff on the reservoir’s eastern shore. The boardwalk follows the Provo River wetlands, so you can still have an outing if the climb is icy. For the two loops, use Ross Creek off SR‑248 between Park City and Kamas. A generic search for Jordanelle can send you to Hailstone on the other side of the reservoir.",
              "The park lists $10 vehicle day use at either entrance from November through April and $20 from May through October. Winter road plowing does not establish trail footing. The conditions page sometimes focuses on boat ramps. If it gives no walking update, call the park at 435‑649‑9540 before driving."
            ],
            "refs": [
              [
                "Park map and entrance locations",
                "https://stateparks.utah.gov/wp-content/uploads/jordanelle-digital-brochure-2026.pdf"
              ],
              [
                "Entrance fees by season",
                "https://stateparks.utah.gov/parks/jordanelle/park-fees/"
              ],
              [
                "Park conditions and contact",
                "https://stateparks.utah.gov/parks/jordanelle/current-conditions/"
              ]
            ]
          },
          {
            "title": "Dutch Hollow rewards ten minutes with the map",
            "paragraphs": [
              "From US‑40, take River Road west 2.3 miles, then Dutch Canyon Road north. Keep right at the forks for roughly 0.7 mile to the large lot. Download the park’s Dutch Hollow trail guide while you have reception. Trace your selected loop back to the same parking area.",
              "The valley directory’s 56-minute average and its family outing estimate of one to two hours answer different questions. Use the longer allowance for stops and unfamiliar junctions. In snow, estimate using your own pace. In thawing mud, choose a different surface to avoid damaging the trail."
            ],
            "refs": [
              [
                "Local directions and seasonal guidance",
                "https://www.gohebervalley.com/dutch-hollow-trail/"
              ],
              [
                "State park trail guide and map",
                "https://stateparks.utah.gov/parks/wasatch-mountain/things-to-do/"
              ]
            ]
          },
          {
            "title": "Why the Bald Mountain distances disagree",
            "paragraphs": [
              "The Forest Service inventory gives trail 3202 a length of 1.2 miles between trailhead and summit. Visit Utah describes a two-mile ascent and four-mile round trip from Bald Mountain Pass. Neither source explains the discrepancy. Use four miles for planning and check the posted trailhead map when you arrive.",
              "From Kamas, the signed trailhead is roughly 29 miles up SR‑150. UDOT typically closes this highway through winter, with reopening dependent on snow and road work. Only use the road-access itinerary after confirming it is open. If thunderstorms are forecast during your exposed summit window, choose the lower outing."
            ],
            "refs": [
              [
                "Forest Service inventory · trail 3202",
                "https://www.fs.usda.gov/Internet/FSE_DOCUMENTS/stelprdb5370807.pdf"
              ],
              [
                "Summit directions and elevation",
                "https://www.visitutah.com/articles/hike-bald-mountain"
              ],
              [
                "UDOT seasonal road status",
                "https://connect.udot.utah.gov/current-conditions/seasonal-roads/"
              ]
            ]
          }
        ]
      },
      steps: [
        step("Three Rocks · a short first climb", "At Jordanelle’s Rock Cliff area, Three Rocks is 0.7 mile round trip with 150 feet of elevation change. Choose this for a short climb with a view. For a gentler outing from the same area, explore the elevated boardwalks near the Provo River."),
        step("Wada Way · a longer loop", "Start from Ross Creek for the 1.85-mile Wada Way loop. Keetley is a separate 1.69-mile loop from the same area. Save the park map before leaving Heber and mark your chosen loop so you can recognize the junction with the much longer Perimeter Trail."),
        step("Heber Valley Overlook · practice route planning", "Open the Dutch Hollow trail guide on the Wasatch Mountain State Park page. Trace your approach from the trailhead to Heber Valley Overlook and back. Count the approach in both directions when estimating your day. The trail network is shared with cyclists and horses."),
        step("Plan for a summit · Bald Mountain", "For a later summer goal, find Bald Mountain trail 3202 in the Forest Service guide. It lists 1.2 miles from the trailhead to the summit, about 2.4 miles out and back. Check Mirror Lake Highway access and the mountain forecast before choosing a date."),
        step("Before you head out", "Start with Three Rocks if you want a short test of footing and pace. Check the park’s conditions and entrance access the day you go, especially in winter. Save an offline map and set a turnaround time that leaves daylight for the return.")
      ],
      sources: [
        source("Jordanelle · routes and distances", "https://stateparks.utah.gov/parks/jordanelle/things-to-do/"),
        source("Jordanelle · current conditions", "https://stateparks.utah.gov/parks/jordanelle/current-conditions/"),
        source("Wasatch Mountain · Dutch Hollow trail guide", "https://stateparks.utah.gov/parks/wasatch-mountain/things-to-do/"),
        source("Forest Service · Bald Mountain trail listing (PDF)", "https://www.fs.usda.gov/Internet/FSE_DOCUMENTS/stelprdb5370807.pdf")
      ]
    },
    {
      id: "piano", title: "Learn piano", category: "Learn",
      description: "A full course from note names to expressive playing: rhythm, scales, chords, progressions, voicing, pedal, and your first arrangement.",
      research: {
        "title": "From note names to beautiful piano",
        "lead": "A full course for your keyboard, starting from where you are: you know the note names. Over about 20 weeks at 30 minutes a day, you’ll learn rhythm, scales, how chords are built, the progressions behind songs, voice leading, left-hand patterns, the pedal, seventh and color chords, minor keys, and basic reading. You’ll finish by arranging a full hymn. Every chapter tells you exactly which keys to press and what to listen for. Start today with chapter 1, and record one minute of your playing before you begin.",
        "sections": [
          {
            "title": "1 · Start here: how this course works",
            "intro": "You already know the note names. This course takes you from there to playing songs with full, expressive harmony and understanding why they sound the way they do. You’ll read chord charts, voice chords so they flow, accompany a melody, and shape it with touch and pedal. Plan on about 20 weeks at 30 minutes a day. The checkpoints, not the calendar, decide when you move on.",
            "columns": [
              "Part",
              "Weeks",
              "Chapters",
              "By the end you can"
            ],
            "rows": [
              [
                "1 · Foundations",
                "1–4",
                "2–5",
                "Sit and move well, name every key, keep steady time, and play major scales in six keys."
              ],
              [
                "2 · Harmony",
                "5–10",
                "6–10",
                "Build any triad, find the chords in a key, and play common progressions smoothly with good voice leading."
              ],
              [
                "3 · Making it musical",
                "11–14",
                "11–13",
                "Accompany yourself with left-hand patterns, put a melody on top, and shape it with dynamics and pedal."
              ],
              [
                "4 · Color",
                "15–18",
                "14–17",
                "Use seventh chords, sus and add9 chords, borrowed chords, and minor keys, and read basic notation."
              ],
              [
                "5 · Your first arrangement",
                "19–20+",
                "18–19",
                "Turn a chord chart into a full, beautiful arrangement and choose what to learn next."
              ]
            ],
            "paragraphs": [
              "Each chapter gives you the idea, the exact keys to press, a “Listen for” check so you can tell whether it’s right, and a checkpoint. Move on when you pass the checkpoint, even if that’s sooner or later than the suggested week. If you can only manage 15 minutes, use the same routine at half length. You’ll still get there.",
              "Three rules matter more than talent. Practice slowly enough to be correct, because speed comes from accuracy, not the reverse. Stay physically relaxed: shoulders down, wrists loose, no gripping. And record yourself once a week on your phone. Today, before anything else, record a minute of whatever you can play now. You’ll want that recording at the end.",
              "Octave numbers: this course names keys like C4 or G3. C4 is middle C. Each new C starts the next number, so the B just below middle C is B3 and the D just above it is D4. On an 88-key piano, middle C is the fourth C from the left. On most 61-key keyboards, it’s the third."
            ],
            "code": "YOUR DAILY 30 MINUTES\n 5 min  warm-up: five-finger patterns, then scales\n10 min  today's chapter: the new idea + exercise\n10 min  songs: progressions or your current piece\n 5 min  play for fun: improvise, revisit favorites\n\nWEEKLY\nRecord one minute. Save it with the date.",
            "keyboards": [
              {
                "title": "Find middle C: it’s C4, the anchor for every diagram",
                "wide": true,
                "range": [
                  "C2",
                  "B5"
                ],
                "items": [
                  {
                    "label": "Middle C",
                    "rh": [
                      "C4"
                    ],
                    "sub": "every C is labeled under the keys; C4 is in red"
                  }
                ]
              }
            ]
          },
          {
            "title": "2 · Your hands and the keyboard",
            "intro": "Week 1. Good piano sound starts with how you sit and how your fingers meet the keys. Set the bench so your forearms are level with the keys when your hands rest on them. Sit on the front half of the bench with your feet flat, centered on middle C, and far enough back that your elbows are slightly in front of your body. Curve your fingers as if holding a ball and play on the fingertips, with the thumb on its outer corner. Keep the wrist level, neither sagging nor raised.",
            "paragraphs": [
              "Finger numbers are the same on both hands: thumb is 1, little finger is 5. Music marks fingering with these numbers, and this course uses them throughout.",
              "Exercise, the five-finger position. Right hand: thumb on C4, and fingers 2 to 5 on D, E, F, G. Play 1-2-3-4-5-4-3-2-1 slowly. Left hand: little finger on C3, and fingers 5-4-3-2-1 play C, D, E, F, G. Play each hand alone, then both together, so both hands move up and down at the same time. Play legato, meaning connected: the next key goes down exactly as the last one comes up, with no gap and no overlap.",
              "Then move the same pattern to G (G A B C D) and F (F G A B♭ C). In F your fourth finger plays the black key B♭.",
              "Listen for: every note at the same volume and length. Fingers 4 and 5 tend to come out weak and uneven. Slow down until they match the others.",
              "Checkpoint: the five-finger pattern hands together on C, G, and F, four times through, with a metronome at 60 in quarter notes. No mistakes, and shoulders still relaxed at the end."
            ],
            "refs": [
              [
                "musictheory.net · Keyboard note trainer",
                "https://www.musictheory.net/exercises/keyboard"
              ]
            ],
            "keyboards": [
              {
                "title": "Five-finger position on C",
                "wide": true,
                "range": [
                  "C3",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Both hands on C",
                    "lh": [
                      "C3",
                      "D3",
                      "E3",
                      "F3",
                      "G3"
                    ],
                    "rh": [
                      "C4",
                      "D4",
                      "E4",
                      "F4",
                      "G4"
                    ],
                    "fingers": {
                      "C3": 5,
                      "D3": 4,
                      "E3": 3,
                      "F3": 2,
                      "G3": 1,
                      "C4": 1,
                      "D4": 2,
                      "E4": 3,
                      "F4": 4,
                      "G4": 5
                    },
                    "sub": "left pinky on C3, right thumb on C4"
                  }
                ]
              },
              {
                "title": "Move the same shape to G and F",
                "range": [
                  "C4",
                  "E5"
                ],
                "items": [
                  {
                    "label": "G position",
                    "rh": [
                      "G4",
                      "A4",
                      "B4",
                      "C5",
                      "D5"
                    ],
                    "fingers": {
                      "G4": 1,
                      "A4": 2,
                      "B4": 3,
                      "C5": 4,
                      "D5": 5
                    }
                  },
                  {
                    "label": "F position",
                    "rh": [
                      "F4",
                      "G4",
                      "A4",
                      "Bb4",
                      "C5"
                    ],
                    "fingers": {
                      "F4": 1,
                      "G4": 2,
                      "A4": 3,
                      "Bb4": 4,
                      "C5": 5
                    },
                    "sub": "finger 4 on the black key"
                  }
                ]
              }
            ]
          },
          {
            "title": "3 · Sharps, flats, and half steps",
            "intro": "Week 1–2. A sharp (♯) raises a note by one half step, a flat (♭) lowers it by one, and a natural (♮) cancels either. A half step is the distance from any key to the very next key, black or white. A whole step is two half steps. Every black key has two names: the key between C and D is both C♯ and D♭. E–F and B–C are half steps with no black key between them.",
            "paragraphs": [
              "Exercise, the chromatic scale. Play all 12 keys from C4 up to C5 with your right hand. Use finger 3 on every black key and thumb on the white keys, except where two white keys sit side by side (E–F and B–C), where you use 1 then 2. Going up: C(1) C♯(3) D(1) D♯(3) E(1) F(2) F♯(3) G(1) G♯(3) A(1) A♯(3) B(1) C(2). Come back down with the same fingers in reverse.",
              "Exercise, two strange scales by ear. Play C D E F♯ G♯ A♯ C, all whole steps. That’s the whole-tone scale, and it sounds dreamy, as though it never lands. Then play the C major scale, C D E F G A B C. Notice how its mix of whole and half steps gives it a sense of home. The next chapters explain why.",
              "Listen for: the chromatic scale should glide evenly with no bumps where the thumb plays.",
              "Checkpoint: point to any key and name it both ways (for example, A♭ or G♯). Name the key a half step and a whole step above and below it in under three seconds. Get 20 in a row on the keyboard trainer."
            ],
            "refs": [
              [
                "musictheory.net · Steps and accidentals",
                "https://www.musictheory.net/lessons/20"
              ],
              [
                "musictheory.net · Keyboard reverse identification",
                "https://www.musictheory.net/exercises/keyboard-reverse"
              ]
            ],
            "keyboards": [
              {
                "title": "Every key has a name (black keys have two)",
                "wide": true,
                "range": [
                  "C4",
                  "B4"
                ],
                "items": [
                  {
                    "label": "One octave",
                    "labelAll": true,
                    "sub": "C♯ and D♭ are the same key"
                  }
                ]
              },
              {
                "title": "Half steps and whole steps",
                "range": [
                  "C4",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Half step",
                    "rh": [
                      "C4",
                      "C#4"
                    ],
                    "sub": "C to C♯, the very next key"
                  },
                  {
                    "label": "Half step",
                    "rh": [
                      "E4",
                      "F4"
                    ],
                    "sub": "E to F, no black key between"
                  },
                  {
                    "label": "Whole step",
                    "rh": [
                      "C4",
                      "D4"
                    ],
                    "sub": "C to D, skip one key"
                  },
                  {
                    "label": "Whole step",
                    "rh": [
                      "E4",
                      "F#4"
                    ],
                    "sub": "E to F♯, skip one key"
                  }
                ]
              },
              {
                "title": "Chromatic scale fingering (right hand, going up)",
                "wide": true,
                "range": [
                  "C4",
                  "C5"
                ],
                "items": [
                  {
                    "label": "All 12 keys",
                    "rh": [
                      "C4",
                      "C#4",
                      "D4",
                      "D#4",
                      "E4",
                      "F4",
                      "F#4",
                      "G4",
                      "G#4",
                      "A4",
                      "A#4",
                      "B4",
                      "C5"
                    ],
                    "fingers": {
                      "C4": 1,
                      "C#4": 3,
                      "D4": 1,
                      "D#4": 3,
                      "E4": 1,
                      "F4": 2,
                      "F#4": 3,
                      "G4": 1,
                      "G#4": 3,
                      "A4": 1,
                      "A#4": 3,
                      "B4": 1,
                      "C5": 2
                    },
                    "sub": "3 on every black key; 1–2 on E–F and B–C"
                  }
                ]
              }
            ]
          },
          {
            "title": "4 · Rhythm and steady time",
            "intro": "Week 2. Beautiful playing is mostly time. A steady pulse lets a listener relax into the music. A time signature’s top number tells you how many beats are in each bar. The bottom 4 means a quarter note gets one beat. In 4/4 you count 1 2 3 4, and in 3/4, waltz time, you count 1 2 3. You’ll need a metronome: any free metronome app works.",
            "columns": [
              "Note",
              "Beats",
              "How to count it in 4/4"
            ],
            "rows": [
              [
                "Whole note",
                "4",
                "1 2 3 4: play on 1 and hold"
              ],
              [
                "Dotted half",
                "3",
                "1 2 3: the dot adds half the note’s value"
              ],
              [
                "Half note",
                "2",
                "1 2 or 3 4"
              ],
              [
                "Dotted quarter",
                "1½",
                "1 (2): then the next note comes on the “&” of 2"
              ],
              [
                "Quarter note",
                "1",
                "1"
              ],
              [
                "Eighth notes",
                "½ each",
                "1 & 2 &: two notes per beat"
              ],
              [
                "Rests",
                "same as the matching note",
                "Silence for exactly that long. Keep counting."
              ]
            ],
            "paragraphs": [
              "Exercise: put your right thumb on C4 and the metronome at 60. Count out loud and play four bars of each: whole notes, half notes, quarter notes, and eighth notes. Then switch value every bar without stopping. Finally, play the dotted rhythm in the grid below, which is the rhythm of countless melodies.",
              "Exercise: at 90, play a waltz. Left hand C3 on beat 1, and right hand E4 and G4 together on beats 2 and 3. Then change to F (left F2, right A3 and C4) and G (left G2, right B3 and D4).",
              "Listen for: when you are exactly on the beat, the click seems to disappear under your note. If you can hear the click separately, you’re early or late.",
              "Checkpoint: switch freely between note values bar by bar at 60, counting aloud, for one minute without losing the count."
            ],
            "code": "COUNT GRID (X = play, . = hold)\n4/4         1 & 2 & 3 & 4 &\nwhole       X . . . . . . .\nhalves      X . . . X . . .\nquarters    X . X . X . X .\neighths     X X X X X X X X\ndotted      X . . X X . . X\n\n3/4         1 & 2 & 3 &\nwaltz       X . X . X .\n            bass  chord chord",
            "refs": [
              [
                "musictheory.net · Note duration",
                "https://www.musictheory.net/lessons/11"
              ],
              [
                "musictheory.net · Measures and time signature",
                "https://www.musictheory.net/lessons/12"
              ],
              [
                "musictheory.net · Rest duration",
                "https://www.musictheory.net/lessons/13"
              ],
              [
                "musictheory.net · Dots and ties",
                "https://www.musictheory.net/lessons/14"
              ]
            ],
            "keyboards": [
              {
                "title": "The waltz: bass on beat 1, chord on beats 2 and 3",
                "range": [
                  "F2",
                  "A4"
                ],
                "items": [
                  {
                    "label": "C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "E4",
                      "G4"
                    ]
                  },
                  {
                    "label": "F",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "A3",
                      "C4"
                    ]
                  },
                  {
                    "label": "G",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "B3",
                      "D4"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "title": "5 · Major scales and keys",
            "intro": "Weeks 3–4. A major scale is eight notes built with one pattern: whole, whole, half, whole, whole, whole, half. Start that pattern on any key and you get that key’s major scale. The black keys it picks up become the key signature. Each scale step has a number, 1 to 7, and those numbers are how musicians talk about melody and harmony in any key. Step 1 is home (the tonic), 5 is the dominant, and 7 is the leading tone, which pulls hard back up to 1.",
            "columns": [
              "Key",
              "Notes",
              "Sharps or flats",
              "Right-hand fingers",
              "Left-hand fingers"
            ],
            "rows": [
              [
                "C major",
                "C D E F G A B C",
                "none",
                "1 2 3 1 2 3 4 5",
                "5 4 3 2 1 3 2 1"
              ],
              [
                "G major",
                "G A B C D E F♯ G",
                "F♯",
                "1 2 3 1 2 3 4 5",
                "5 4 3 2 1 3 2 1"
              ],
              [
                "D major",
                "D E F♯ G A B C♯ D",
                "F♯ C♯",
                "1 2 3 1 2 3 4 5",
                "5 4 3 2 1 3 2 1"
              ],
              [
                "A major",
                "A B C♯ D E F♯ G♯ A",
                "F♯ C♯ G♯",
                "1 2 3 1 2 3 4 5",
                "5 4 3 2 1 3 2 1"
              ],
              [
                "E major",
                "E F♯ G♯ A B C♯ D♯ E",
                "F♯ C♯ G♯ D♯",
                "1 2 3 1 2 3 4 5",
                "5 4 3 2 1 3 2 1"
              ],
              [
                "F major",
                "F G A B♭ C D E F",
                "B♭",
                "1 2 3 4 1 2 3 4",
                "5 4 3 2 1 3 2 1"
              ]
            ],
            "paragraphs": [
              "How to play them: one octave, one hand at a time, in quarter notes. In the right hand going up, the thumb passes under the hand after finger 3 (or 4 in F). In the left hand going up, finger 3 crosses over the thumb. Move the hand smoothly sideways rather than twisting the wrist.",
              "Exercise, feel the pull. Play the C scale up to B and stop. Hold it. Your ear wants C. That tension and release between 7 and 1, and between the 5 chord and the 1 chord, is the engine of almost all the harmony you’ll learn.",
              "Listen for: an even line, especially at the thumb crossing. If you hear a bump there, slow down and practice just those three notes.",
              "Checkpoint: C, G, D, and F major, hands separately, up and down one octave at 80 in quarter notes, evenly. Then C and G hands together."
            ],
            "code": "CIRCLE OF FIFTHS (each step adds one sharp or flat)\nsharps:  C  G  D  A  E  B  F#\n         0  1  2  3  4  5  6\nflats:   C  F  Bb Eb Ab Db Gb\n         0  1  2  3  4  5  6\n\norder of sharps:  F C G D A E B\norder of flats:   B E A D G C F",
            "refs": [
              [
                "musictheory.net · The major scale",
                "https://www.musictheory.net/lessons/21"
              ],
              [
                "musictheory.net · Scale degrees",
                "https://www.musictheory.net/lessons/23"
              ],
              [
                "musictheory.net · Key signatures",
                "https://www.musictheory.net/lessons/24"
              ]
            ],
            "keyboards": [
              {
                "title": "Scale fingerings, one octave up",
                "items": [
                  {
                    "label": "C major · right hand",
                    "rh": [
                      "C4",
                      "D4",
                      "E4",
                      "F4",
                      "G4",
                      "A4",
                      "B4",
                      "C5"
                    ],
                    "fingers": {
                      "C4": 1,
                      "D4": 2,
                      "E4": 3,
                      "F4": 1,
                      "G4": 2,
                      "A4": 3,
                      "B4": 4,
                      "C5": 5
                    },
                    "range": [
                      "C4",
                      "C5"
                    ],
                    "sub": "thumb tucks under to F"
                  },
                  {
                    "label": "C major · left hand",
                    "lh": [
                      "C3",
                      "D3",
                      "E3",
                      "F3",
                      "G3",
                      "A3",
                      "B3",
                      "C4"
                    ],
                    "fingers": {
                      "C3": 5,
                      "D3": 4,
                      "E3": 3,
                      "F3": 2,
                      "G3": 1,
                      "A3": 3,
                      "B3": 2,
                      "C4": 1
                    },
                    "range": [
                      "C3",
                      "C4"
                    ],
                    "sub": "finger 3 crosses over to A"
                  },
                  {
                    "label": "G major",
                    "rh": [
                      "G4",
                      "A4",
                      "B4",
                      "C5",
                      "D5",
                      "E5",
                      "F#5",
                      "G5"
                    ],
                    "fingers": {
                      "G4": 1,
                      "A4": 2,
                      "B4": 3,
                      "C5": 1,
                      "D5": 2,
                      "E5": 3,
                      "F#5": 4,
                      "G5": 5
                    },
                    "range": [
                      "G4",
                      "G5"
                    ],
                    "sub": "one black key: F♯"
                  },
                  {
                    "label": "D major",
                    "rh": [
                      "D4",
                      "E4",
                      "F#4",
                      "G4",
                      "A4",
                      "B4",
                      "C#5",
                      "D5"
                    ],
                    "fingers": {
                      "D4": 1,
                      "E4": 2,
                      "F#4": 3,
                      "G4": 1,
                      "A4": 2,
                      "B4": 3,
                      "C#5": 4,
                      "D5": 5
                    },
                    "range": [
                      "D4",
                      "D5"
                    ],
                    "sub": "F♯ and C♯"
                  },
                  {
                    "label": "F major",
                    "rh": [
                      "F4",
                      "G4",
                      "A4",
                      "Bb4",
                      "C5",
                      "D5",
                      "E5",
                      "F5"
                    ],
                    "fingers": {
                      "F4": 1,
                      "G4": 2,
                      "A4": 3,
                      "Bb4": 4,
                      "C5": 1,
                      "D5": 2,
                      "E5": 3,
                      "F5": 4
                    },
                    "range": [
                      "F4",
                      "F5"
                    ],
                    "sub": "B♭, and the thumb crosses after 4"
                  }
                ]
              }
            ]
          },
          {
            "title": "6 · Intervals: the distance between notes",
            "intro": "Week 5. An interval is the distance between two notes, counted in half steps. Each interval has its own sound, and chords are just stacks of intervals. Learn them by ear and harmony stops being abstract. The song cues below are the openings people commonly use to remember each sound.",
            "columns": [
              "Half steps",
              "Interval",
              "From C",
              "Sound",
              "Remember it by"
            ],
            "rows": [
              [
                "1",
                "minor 2nd",
                "C–D♭",
                "tense, rubbing",
                "the shark theme from Jaws"
              ],
              [
                "2",
                "major 2nd",
                "C–D",
                "a step",
                "do–re"
              ],
              [
                "3",
                "minor 3rd",
                "C–E♭",
                "darker, tender",
                "Greensleeves"
              ],
              [
                "4",
                "major 3rd",
                "C–E",
                "bright, sweet",
                "When the Saints Go Marching In"
              ],
              [
                "5",
                "perfect 4th",
                "C–F",
                "open, announcing",
                "Here Comes the Bride"
              ],
              [
                "6",
                "tritone",
                "C–F♯",
                "restless, unstable",
                "Maria from West Side Story"
              ],
              [
                "7",
                "perfect 5th",
                "C–G",
                "strong, hollow",
                "Twinkle, Twinkle, Little Star"
              ],
              [
                "8",
                "minor 6th",
                "C–A♭",
                "bittersweet, yearning",
                "listen and describe it yourself"
              ],
              [
                "9",
                "major 6th",
                "C–A",
                "warm, open",
                "My Bonnie Lies over the Ocean"
              ],
              [
                "10",
                "minor 7th",
                "C–B♭",
                "bluesy, unresolved",
                "Somewhere from West Side Story"
              ],
              [
                "11",
                "major 7th",
                "C–B",
                "dreamy, wants to rise",
                "play B then C and feel it"
              ],
              [
                "12",
                "octave",
                "C–C",
                "the same note, higher",
                "Somewhere Over the Rainbow"
              ]
            ],
            "paragraphs": [
              "Exercise: play each interval from C4, first one note after the other and then both together. Sing the top note. Then start from G and from F, counting half steps on the keyboard each time.",
              "Notice which ones sound settled when played together (3rds, 6ths, 5ths, octaves) and which ones rub (2nds, 7ths, the tritone). Settled intervals are consonant. Rubbing ones are dissonant, and they create the tension that makes music move forward.",
              "Listen for: thirds. Every chord you’ll build is made of stacked major and minor thirds, so those two sounds matter most.",
              "Checkpoint: on the interval ear trainer, identify major 3rd, minor 3rd, perfect 5th, and octave correctly 8 times out of 10."
            ],
            "refs": [
              [
                "musictheory.net · Generic intervals",
                "https://www.musictheory.net/lessons/30"
              ],
              [
                "musictheory.net · Specific intervals",
                "https://www.musictheory.net/lessons/31"
              ],
              [
                "musictheory.net · Interval ear training",
                "https://www.musictheory.net/exercises/ear-interval"
              ]
            ],
            "keyboards": [
              {
                "title": "Intervals from C",
                "range": [
                  "C4",
                  "C5"
                ],
                "items": [
                  {
                    "label": "Minor 3rd",
                    "rh": [
                      "C4",
                      "Eb4"
                    ],
                    "sub": "3 half steps · darker"
                  },
                  {
                    "label": "Major 3rd",
                    "rh": [
                      "C4",
                      "E4"
                    ],
                    "sub": "4 half steps · bright"
                  },
                  {
                    "label": "Perfect 4th",
                    "rh": [
                      "C4",
                      "F4"
                    ],
                    "sub": "5 half steps"
                  },
                  {
                    "label": "Perfect 5th",
                    "rh": [
                      "C4",
                      "G4"
                    ],
                    "sub": "7 half steps · strong"
                  },
                  {
                    "label": "Major 6th",
                    "rh": [
                      "C4",
                      "A4"
                    ],
                    "sub": "9 half steps · warm"
                  },
                  {
                    "label": "Octave",
                    "rh": [
                      "C4",
                      "C5"
                    ],
                    "sub": "12 half steps"
                  }
                ]
              }
            ]
          },
          {
            "title": "7 · Triads: major, minor, diminished, augmented",
            "intro": "Week 6. A triad is three notes stacked in thirds: a root, a third, and a fifth. You already played A–C–E. That’s A minor. The kind of third on the bottom and top decides the chord’s quality, and you can build any triad by counting half steps from the root.",
            "columns": [
              "Quality",
              "Recipe in half steps",
              "From C",
              "Symbol",
              "Sound"
            ],
            "rows": [
              [
                "Major",
                "4 + 3",
                "C–E–G",
                "C",
                "bright, settled"
              ],
              [
                "Minor",
                "3 + 4",
                "C–E♭–G",
                "Cm",
                "darker, tender"
              ],
              [
                "Diminished",
                "3 + 3",
                "C–E♭–G♭",
                "Cdim or C°",
                "tense, unstable"
              ],
              [
                "Augmented",
                "4 + 4",
                "C–E–G♯",
                "Caug or C+",
                "suspended, eerie"
              ]
            ],
            "paragraphs": [
              "Shortcuts: lower a major chord’s middle note a half step and it becomes minor. Lower a minor chord’s top note too and it becomes diminished. Raise a major chord’s top note and it becomes augmented.",
              "Exercise: play the major triad on all 12 roots, climbing by half steps from C, with right-hand fingers 1-3-5. Say each name aloud. Then go back through and make each one minor. Notice the three shapes: all white (C, F, G), white–black–white (D, E, A), and the rest.",
              "Listen for: the quality, not the pitch. Close your eyes, have a friend or the chord ear trainer play major or minor, and call it out.",
              "Checkpoint: play any major or minor triad named at random within three seconds, and identify major versus minor by ear 9 times out of 10."
            ],
            "refs": [
              [
                "musictheory.net · Introduction to chords",
                "https://www.musictheory.net/lessons/40"
              ],
              [
                "musictheory.net · Chord construction",
                "https://www.musictheory.net/exercises/chord-construction"
              ],
              [
                "musictheory.net · Chord ear training",
                "https://www.musictheory.net/exercises/ear-chord"
              ]
            ],
            "keyboards": [
              {
                "title": "One root, four qualities (fingers 1-3-5)",
                "range": [
                  "C4",
                  "B4"
                ],
                "items": [
                  {
                    "label": "C major",
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ],
                    "sub": "4 + 3"
                  },
                  {
                    "label": "C minor",
                    "rh": [
                      "C4",
                      "Eb4",
                      "G4"
                    ],
                    "sub": "3 + 4"
                  },
                  {
                    "label": "C diminished",
                    "rh": [
                      "C4",
                      "Eb4",
                      "Gb4"
                    ],
                    "sub": "3 + 3"
                  },
                  {
                    "label": "C augmented",
                    "rh": [
                      "C4",
                      "E4",
                      "G#4"
                    ],
                    "sub": "4 + 4"
                  }
                ]
              },
              {
                "title": "All 12 major triads (lower the middle key a half step for minor)",
                "range": [
                  "C4",
                  "G5"
                ],
                "items": [
                  {
                    "label": "C",
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ]
                  },
                  {
                    "label": "D♭",
                    "rh": [
                      "Db4",
                      "F4",
                      "Ab4"
                    ]
                  },
                  {
                    "label": "D",
                    "rh": [
                      "D4",
                      "F#4",
                      "A4"
                    ]
                  },
                  {
                    "label": "E♭",
                    "rh": [
                      "Eb4",
                      "G4",
                      "Bb4"
                    ]
                  },
                  {
                    "label": "E",
                    "rh": [
                      "E4",
                      "G#4",
                      "B4"
                    ]
                  },
                  {
                    "label": "F",
                    "rh": [
                      "F4",
                      "A4",
                      "C5"
                    ]
                  },
                  {
                    "label": "F♯",
                    "rh": [
                      "F#4",
                      "A#4",
                      "C#5"
                    ]
                  },
                  {
                    "label": "G",
                    "rh": [
                      "G4",
                      "B4",
                      "D5"
                    ]
                  },
                  {
                    "label": "A♭",
                    "rh": [
                      "Ab4",
                      "C5",
                      "Eb5"
                    ]
                  },
                  {
                    "label": "A",
                    "rh": [
                      "A4",
                      "C#5",
                      "E5"
                    ]
                  },
                  {
                    "label": "B♭",
                    "rh": [
                      "Bb4",
                      "D5",
                      "F5"
                    ]
                  },
                  {
                    "label": "B",
                    "rh": [
                      "B4",
                      "D#5",
                      "F#5"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "title": "8 · The chords that live in a key",
            "intro": "Week 7. Build a triad on every note of a major scale using only notes from that scale and you get the seven chords of the key. Songs mostly use these. Musicians name them with Roman numerals: uppercase for major, lowercase for minor, and ° for diminished. That way one name works in every key.",
            "columns": [
              "Scale step",
              "Numeral",
              "Chord in C",
              "Notes",
              "Its job"
            ],
            "rows": [
              [
                "1",
                "I",
                "C",
                "C–E–G",
                "Home. Rest and resolution."
              ],
              [
                "2",
                "ii",
                "Dm",
                "D–F–A",
                "Leads away from home, often toward V."
              ],
              [
                "3",
                "iii",
                "Em",
                "E–G–B",
                "A soft, in-between color."
              ],
              [
                "4",
                "IV",
                "F",
                "F–A–C",
                "Departure. Lifts away from home."
              ],
              [
                "5",
                "V",
                "G",
                "G–B–D",
                "Tension. Wants to go home to I."
              ],
              [
                "6",
                "vi",
                "Am",
                "A–C–E",
                "Home’s sadder twin."
              ],
              [
                "7",
                "vii°",
                "Bdim",
                "B–D–F",
                "Strong tension, a cousin of V."
              ]
            ],
            "paragraphs": [
              "The pattern is the same in every major key: major, minor, minor, major, major, minor, diminished. In G: G, Am, Bm, C, D, Em, F♯dim. In F: F, Gm, Am, B♭, C, Dm, Edim. In D: D, Em, F♯m, G, A, Bm, C♯dim.",
              "Cadences are the punctuation of music. V–I sounds like a period: “The end.” IV–I sounds like “A-men.” Stopping on V sounds like a comma or a question. V–vi is a deceptive cadence: you expect home and get its sad twin instead.",
              "Exercise: with your left hand on the root and your right hand playing the triad, play each cadence in C (G–C, F–C, C–G, G–Am). Say which one feels finished.",
              "Checkpoint: name and play all seven chords in C, G, and F without looking at this page."
            ],
            "refs": [
              [
                "musictheory.net · Diatonic triads",
                "https://www.musictheory.net/lessons/43"
              ],
              [
                "musictheory.net · Roman numeral analysis: triads",
                "https://www.musictheory.net/lessons/44"
              ],
              [
                "musictheory.net · Phrases and cadences",
                "https://www.musictheory.net/lessons/55"
              ]
            ],
            "keyboards": [
              {
                "title": "The seven chords of C major",
                "range": [
                  "C4",
                  "G5"
                ],
                "items": [
                  {
                    "label": "I · C",
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ]
                  },
                  {
                    "label": "ii · Dm",
                    "rh": [
                      "D4",
                      "F4",
                      "A4"
                    ]
                  },
                  {
                    "label": "iii · Em",
                    "rh": [
                      "E4",
                      "G4",
                      "B4"
                    ]
                  },
                  {
                    "label": "IV · F",
                    "rh": [
                      "F4",
                      "A4",
                      "C5"
                    ]
                  },
                  {
                    "label": "V · G",
                    "rh": [
                      "G4",
                      "B4",
                      "D5"
                    ]
                  },
                  {
                    "label": "vi · Am",
                    "rh": [
                      "A4",
                      "C5",
                      "E5"
                    ]
                  },
                  {
                    "label": "vii° · Bdim",
                    "rh": [
                      "B4",
                      "D5",
                      "F5"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "title": "9 · Progressions: the chord patterns behind songs",
            "intro": "Week 8. A progression is an order of chords. A handful of them power a huge share of popular music, hymns, and standards. Learn them by numeral so you can play them in any key.",
            "columns": [
              "Progression",
              "In C",
              "In G",
              "Feel"
            ],
            "rows": [
              [
                "I–V–vi–IV",
                "C G Am F",
                "G D Em C",
                "The modern pop anthem."
              ],
              [
                "I–vi–IV–V",
                "C Am F G",
                "G Em C D",
                "1950s doo-wop ballad."
              ],
              [
                "vi–IV–I–V",
                "Am F C G",
                "Em C G D",
                "Same chords, starting in the shadows."
              ],
              [
                "I–IV–V–I",
                "C F G C",
                "G C D G",
                "Folk, hymns, early rock."
              ],
              [
                "I–IV–I–V",
                "C F C G",
                "G C G D",
                "Country and gospel."
              ],
              [
                "ii–V–I",
                "Dm G C",
                "Am D G",
                "The backbone of jazz standards."
              ]
            ],
            "paragraphs": [
              "How to play them: left hand plays the chord’s root below middle C. Right hand plays the triad in root position. One chord per bar, counting 1 2 3 4. Play each progression four times through at 70, then change the right hand to steady quarter notes.",
              "Exercise: make your own progression. Start on I, end with V–I, and use any chords from the key in between. Play it until it feels like a song.",
              "Listen for: where home is. When you hit V, you should feel the pull to I. If a progression ends on V, it should feel unfinished.",
              "Checkpoint: I–V–vi–IV in C, G, and F without stopping, at 80, four times each."
            ],
            "refs": [
              [
                "musictheory.net · Circle progressions",
                "https://www.musictheory.net/lessons/56"
              ],
              [
                "musictheory.net · Common chord progressions",
                "https://www.musictheory.net/lessons/57"
              ]
            ],
            "keyboards": [
              {
                "title": "I–V–vi–IV in C, root position (chapter 10 makes it smoother)",
                "range": [
                  "F2",
                  "E5"
                ],
                "items": [
                  {
                    "label": "I · C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ]
                  },
                  {
                    "label": "V · G",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "G4",
                      "B4",
                      "D5"
                    ]
                  },
                  {
                    "label": "vi · Am",
                    "lh": [
                      "A2"
                    ],
                    "rh": [
                      "A4",
                      "C5",
                      "E5"
                    ]
                  },
                  {
                    "label": "IV · F",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "F4",
                      "A4",
                      "C5"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "title": "10 · Inversions and smooth voice leading",
            "intro": "Weeks 9–10. Jumping your hand to root-position chords sounds choppy. Pianists keep their hands nearly still and rearrange the notes. Same notes, different order is called an inversion. C–E–G is root position, E–G–C is first inversion, and G–C–E is second inversion. Choosing the inversion that’s closest to the last chord is called voice leading. It’s the single biggest step from “playing chords” to sounding like a pianist.",
            "paragraphs": [
              "The rules: keep any note the two chords share, and move every other note to the nearest available note. Keep your left hand on the roots, low and simple, and let the right hand do the voice leading.",
              "Exercise: play I–V–vi–IV and ii–V–I in C using the voicings below, with left-hand roots C3, G2, A2, F2 and D3, G2, C3. Then work out the same idea in G yourself, starting from G3–B3–D4.",
              "Listen for: the top note of each right-hand chord makes its own little melody. In the I–V–vi–IV voicing below it goes G, G, A, A. Hearing that inner line is what makes chord playing sound intentional.",
              "Checkpoint: both progressions voice-led in C and G, at 70, without looking at your hands for each change."
            ],
            "refs": [
              [
                "musictheory.net · Triad inversion",
                "https://www.musictheory.net/lessons/42"
              ],
              [
                "musictheory.net · Voicing chords",
                "https://www.musictheory.net/lessons/51"
              ],
              [
                "musictheory.net · Triads in first inversion",
                "https://www.musictheory.net/lessons/60"
              ],
              [
                "musictheory.net · Triads in second inversion",
                "https://www.musictheory.net/lessons/61"
              ]
            ],
            "keyboards": [
              {
                "title": "C major three ways",
                "range": [
                  "C4",
                  "E5"
                ],
                "items": [
                  {
                    "label": "Root position",
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ],
                    "fingers": {
                      "C4": 1,
                      "E4": 3,
                      "G4": 5
                    }
                  },
                  {
                    "label": "1st inversion",
                    "rh": [
                      "E4",
                      "G4",
                      "C5"
                    ],
                    "fingers": {
                      "E4": 1,
                      "G4": 2,
                      "C5": 5
                    },
                    "sub": "C/E"
                  },
                  {
                    "label": "2nd inversion",
                    "rh": [
                      "G4",
                      "C5",
                      "E5"
                    ],
                    "fingers": {
                      "G4": 1,
                      "C5": 3,
                      "E5": 5
                    },
                    "sub": "C/G"
                  }
                ]
              },
              {
                "title": "I–V–vi–IV, voice-led: the right hand barely moves",
                "range": [
                  "F2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ]
                  },
                  {
                    "label": "G",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "B3",
                      "D4",
                      "G4"
                    ]
                  },
                  {
                    "label": "Am",
                    "lh": [
                      "A2"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "A4"
                    ]
                  },
                  {
                    "label": "F",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "C4",
                      "F4",
                      "A4"
                    ]
                  }
                ]
              },
              {
                "title": "ii–V–I, voice-led",
                "range": [
                  "F2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Dm",
                    "lh": [
                      "D3"
                    ],
                    "rh": [
                      "A3",
                      "D4",
                      "F4"
                    ]
                  },
                  {
                    "label": "G",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "B3",
                      "D4",
                      "G4"
                    ]
                  },
                  {
                    "label": "C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "title": "11 · Left-hand patterns that make chords move",
            "intro": "Week 11. A left hand that only holds roots sounds stiff. These patterns turn a chord chart into an accompaniment. Each is shown for a C chord. Move the same shape to G, Am, or F by starting on that chord’s root, for example G2–D3–G3–D3 or F2–C3–F3–C3.",
            "paragraphs": [
              "Exercise: play I–V–vi–IV with pattern 3 in the left hand while the right hand holds voice-led chords from chapter 10 for a whole bar. Then try pattern 4 with the right hand playing chords on every beat. Use pattern 6 for anything in 3/4.",
              "Listen for: the left hand should be quieter than the right, with even eighth notes and the bass note changing exactly on beat 1. If the change is late, practice the last eighth of one bar into the first note of the next.",
              "Checkpoint: patterns 2, 3, and 6 on C–F–G–C at 70 without stopping, while counting aloud."
            ],
            "code": "LEFT-HAND PATTERNS ON C (fingers in brackets)\n1 hold the root     C3 for the whole bar     [5]\n2 root + fifth      C3+G3 on beats 1 and 3   [5+1]\n3 broken 1-5-8-5    C3 G3 C4 G3  C3 G3 C4 G3\n                    eighths: 1 & 2 & 3 & 4 & [5 2 1 2]\n4 pop octave pulse  C2+C3 on 1, RH chords in eighths\n5 Alberti bass      C3 G3 E3 G3  (classical) [5 1 3 1]\n6 waltz (3/4)       C3 | E3+G3 | E3+G3\n                    oom - pah  - pah",
            "refs": [
              [
                "musictheory.net · Common chord progressions",
                "https://www.musictheory.net/lessons/57"
              ]
            ],
            "keyboards": [
              {
                "title": "Left-hand patterns on C (keys used)",
                "range": [
                  "C3",
                  "E4"
                ],
                "items": [
                  {
                    "label": "2 · Root + fifth",
                    "lh": [
                      "C3",
                      "G3"
                    ],
                    "fingers": {
                      "C3": 5,
                      "G3": 1
                    },
                    "sub": "together on beats 1 and 3"
                  },
                  {
                    "label": "3 · Broken 1–5–8–5",
                    "lh": [
                      "C3",
                      "G3",
                      "C4"
                    ],
                    "fingers": {
                      "C3": 5,
                      "G3": 2,
                      "C4": 1
                    },
                    "sub": "C3 G3 C4 G3 in eighths"
                  },
                  {
                    "label": "5 · Alberti bass",
                    "lh": [
                      "C3",
                      "E3",
                      "G3"
                    ],
                    "fingers": {
                      "C3": 5,
                      "E3": 3,
                      "G3": 1
                    },
                    "sub": "C3 G3 E3 G3"
                  },
                  {
                    "label": "6 · Waltz",
                    "lh": [
                      "C3",
                      "E3",
                      "G3"
                    ],
                    "fingers": {
                      "C3": 5,
                      "E3": 3,
                      "G3": 1
                    },
                    "sub": "C3, then E3+G3 twice"
                  }
                ]
              },
              {
                "title": "Pattern 3 moved to the other chords",
                "range": [
                  "F2",
                  "B3"
                ],
                "items": [
                  {
                    "label": "G",
                    "lh": [
                      "G2",
                      "D3",
                      "G3"
                    ],
                    "sub": "G2 D3 G3 D3"
                  },
                  {
                    "label": "Am",
                    "lh": [
                      "A2",
                      "E3",
                      "A3"
                    ],
                    "sub": "A2 E3 A3 E3"
                  },
                  {
                    "label": "F",
                    "lh": [
                      "F2",
                      "C3",
                      "F3"
                    ],
                    "sub": "F2 C3 F3 C3"
                  }
                ]
              }
            ]
          },
          {
            "title": "12 · Melody on top",
            "intro": "Weeks 12–13. In a piano arrangement, the melody is the highest note in the right hand, chord tones sit under it, and the left hand holds the bass and rhythm. Your first melody is the hymn Amazing Grace. The text was written by John Newton in 1779, the tune is NEW BRITAIN, and both are public domain. It’s in 3/4 and starts on beat 3 with a pickup note.",
            "paragraphs": [
              "Step 1: play the melody alone with the right hand, counting 1 2 3 aloud. Durations are written as h (half, 2 beats), q (quarter, 1), e (eighth, ½), dq (dotted quarter, 1½), and dh (dotted half, 3).",
              "Step 2: add the left hand. Play the chord’s root, held for the whole bar, using the chord letters shown. The chords are C, F, and G, which are I, IV, and V.",
              "Step 3: on beat 1 of each bar, add one chord tone just under the melody note with the right hand. For example, in bar 1 play E3 or G3 together with C4. In bar 3, under the C4, add A3 or F3 from the F chord.",
              "Listen for: the melody should sing clearly above everything else. If an added note covers it, play that note more lightly or leave it out.",
              "Checkpoint: the whole melody with left-hand roots, steadily, at 80 in 3/4."
            ],
            "code": "AMAZING GRACE, KEY OF C, 3/4  (bar, chord, melody, words)\npick  G3 q                          A-\n 1 C  C4 h   E4 e C4 e              ma-zing\n 2 C  E4 h   D4 q                   grace how\n 3 F  C4 h   A3 q                   sweet the\n 4 C  G3 h   G3 q                   sound that\n 5 C  C4 h   E4 e C4 e              saved a\n 6 C  E4 h   D4 q                   wretch like\n 7 G  G4 dh                         me\n 8 G  (G4 held 2 beats)  E4 q       I\n 9 C  G4 dq  E4 e G4 e E4 e         once was\n10 C  C4 h   G3 q                   lost but\n11 F  A3 dq  C4 e C4 e A3 e         now am\n12 C  G3 h   G3 q                   found, was\n13 C  C4 h   E4 e C4 e              blind but\n14 G  E4 h   D4 q                   now I\n15 C  C4 dh                         see\n16 C  (hold)",
            "refs": [
              [
                "Hymnary.org · NEW BRITAIN, with free score and audio",
                "https://hymnary.org/tune/new_britain"
              ],
              [
                "Hymnary.org · Amazing grace (text, public domain)",
                "https://hymnary.org/text/amazing_grace_how_sweet_the_sound"
              ]
            ],
            "keyboards": [
              {
                "title": "Every note in the Amazing Grace melody",
                "wide": true,
                "range": [
                  "F3",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Melody range",
                    "rh": [
                      "G3",
                      "A3",
                      "C4",
                      "D4",
                      "E4",
                      "G4"
                    ],
                    "sub": "rest your hand here before you start"
                  }
                ]
              },
              {
                "title": "Step 3: a chord tone under the melody on beat 1",
                "range": [
                  "F2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Bar 1 · C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "G3",
                      "C4"
                    ],
                    "sub": "melody C4, G3 under it"
                  },
                  {
                    "label": "Bar 3 · F",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "A3",
                      "C4"
                    ],
                    "sub": "melody C4, A3 under it"
                  },
                  {
                    "label": "Bar 7 · G",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "D4",
                      "G4"
                    ],
                    "sub": "melody G4, D4 under it"
                  }
                ]
              }
            ]
          },
          {
            "title": "13 · Touch, dynamics, and the sustain pedal",
            "intro": "Weeks 13–14. This is where playing becomes beautiful. The right pedal (sustain) lets strings keep ringing after you release the keys. Used well, it joins chords into one warm sound. Used badly, it smears them. The key technique is legato pedaling: play the new chord, and at that same moment lift the pedal, then press it down again just after. Up with the chord, down right after it.",
            "columns": [
              "Marking",
              "Name",
              "Meaning"
            ],
            "rows": [
              [
                "pp",
                "pianissimo",
                "very soft"
              ],
              [
                "p",
                "piano",
                "soft"
              ],
              [
                "mp",
                "mezzo piano",
                "medium soft"
              ],
              [
                "mf",
                "mezzo forte",
                "medium loud"
              ],
              [
                "f",
                "forte",
                "loud"
              ],
              [
                "ff",
                "fortissimo",
                "very loud"
              ],
              [
                "< / >",
                "crescendo / diminuendo",
                "gradually louder / gradually softer"
              ],
              [
                "rit.",
                "ritardando",
                "gradually slower, often at an ending"
              ]
            ],
            "paragraphs": [
              "Pedal exercise: play C–Am–F–G as whole-note chords, one per bar, counting “1 & 2 & 3 & 4 &.” Lift the pedal exactly on 1 as you play each new chord, and press it down on the “&” of 1. On a digital keyboard, plug the sustain pedal in before you turn the keyboard on. Many keyboards check the pedal’s direction at power-up, so if it works backwards, restart with the pedal connected and not pressed.",
              "Balance exercise: play the right-hand chord C4–E4–G4 and make G louder than the other two by putting a little more arm weight into finger 5 while 1 and 3 play lightly. Then bring out E instead. This skill, called voicing, is how a melody sings over its own chords.",
              "Phrasing: shape each phrase like a spoken sentence. Grow toward its high point, relax at its end, and breathe slightly before the next one. Small, flexible timing within a phrase (rubato) adds feeling. Keep the underlying pulse so the listener never feels lost.",
              "Listen for: no silence between chords, which means you lifted too early or pressed too late, and no blur of the old chord under the new one, which means you lifted too late. Above all, a melody clearly louder than its accompaniment.",
              "Checkpoint: C–Am–F–G with clean legato pedaling, then Amazing Grace with the melody clearly on top, changing the pedal at every bar."
            ],
            "keyboards": [
              {
                "title": "Pedal exercise chords: lift the pedal as each new chord goes down",
                "range": [
                  "F2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ]
                  },
                  {
                    "label": "Am",
                    "lh": [
                      "A2"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "A4"
                    ]
                  },
                  {
                    "label": "F",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "C4",
                      "F4",
                      "A4"
                    ]
                  },
                  {
                    "label": "G",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "B3",
                      "D4",
                      "G4"
                    ]
                  }
                ]
              },
              {
                "title": "Voicing: the outlined key plays loudest",
                "range": [
                  "C4",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Bring out the top",
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ],
                    "accent": [
                      "G4"
                    ],
                    "sub": "more weight in finger 5"
                  },
                  {
                    "label": "Bring out the middle",
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ],
                    "accent": [
                      "E4"
                    ],
                    "sub": "harder, and worth it"
                  }
                ]
              }
            ]
          },
          {
            "title": "14 · Seventh chords: the lush sound",
            "intro": "Weeks 15–16. Add one more third on top of a triad and you get a seventh chord. Sevenths are much of what makes jazz, soul, gospel, and film music sound rich. There are five common types.",
            "columns": [
              "Type",
              "Recipe in half steps",
              "From C",
              "Symbol",
              "Sound"
            ],
            "rows": [
              [
                "Major 7th",
                "4 + 3 + 4",
                "C–E–G–B",
                "Cmaj7",
                "dreamy, warm"
              ],
              [
                "Dominant 7th",
                "4 + 3 + 3",
                "C–E–G–B♭",
                "C7",
                "bluesy, wants to resolve"
              ],
              [
                "Minor 7th",
                "3 + 4 + 3",
                "C–E♭–G–B♭",
                "Cm7",
                "mellow, soulful"
              ],
              [
                "Half-diminished",
                "3 + 3 + 4",
                "C–E♭–G♭–B♭",
                "Cm7♭5 or Cø",
                "dark, yearning"
              ],
              [
                "Diminished 7th",
                "3 + 3 + 3",
                "C–E♭–G♭–A",
                "Cdim7 or C°7",
                "dramatic, suspenseful"
              ]
            ],
            "paragraphs": [
              "The seven chords of C major become Cmaj7, Dm7, Em7, Fmaj7, G7, Am7, and Bm7♭5. Why does G7 pull so hard to C? It contains B and F, a tritone, and those two notes resolve by half step: B up to C, and F down to E.",
              "Exercise, shell voicings: left hand on the root, right hand on just the 3rd and 7th. This is the sound of a pro jazz pianist with almost no effort. Play ii–V–I below and notice that only one right-hand note moves at each change.",
              "Exercise, the turnaround Cmaj7–Am7–Dm7–G7, voice-led below, with the pedal changing at every chord. Loop it and it will sound like the end of a jazz ballad.",
              "Checkpoint: build all five types on C, F, and G, and play the turnaround smoothly at 70."
            ],
            "refs": [
              [
                "musictheory.net · Seventh chords",
                "https://www.musictheory.net/lessons/45"
              ],
              [
                "musictheory.net · Diatonic seventh chords",
                "https://www.musictheory.net/lessons/46"
              ],
              [
                "musictheory.net · More seventh chords",
                "https://www.musictheory.net/lessons/48"
              ],
              [
                "musictheory.net · Roman numeral analysis: seventh chords",
                "https://www.musictheory.net/lessons/49"
              ]
            ],
            "keyboards": [
              {
                "title": "Five seventh chords on C",
                "range": [
                  "C4",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Cmaj7",
                    "rh": [
                      "C4",
                      "E4",
                      "G4",
                      "B4"
                    ],
                    "sub": "dreamy"
                  },
                  {
                    "label": "C7",
                    "rh": [
                      "C4",
                      "E4",
                      "G4",
                      "Bb4"
                    ],
                    "sub": "bluesy"
                  },
                  {
                    "label": "Cm7",
                    "rh": [
                      "C4",
                      "Eb4",
                      "G4",
                      "Bb4"
                    ],
                    "sub": "mellow"
                  },
                  {
                    "label": "Cm7♭5",
                    "rh": [
                      "C4",
                      "Eb4",
                      "Gb4",
                      "Bb4"
                    ],
                    "sub": "yearning"
                  },
                  {
                    "label": "Cdim7",
                    "rh": [
                      "C4",
                      "Eb4",
                      "Gb4",
                      "A4"
                    ],
                    "sub": "dramatic"
                  }
                ]
              },
              {
                "title": "ii–V–I shells: root below, 3rd and 7th above",
                "range": [
                  "G2",
                  "C5"
                ],
                "items": [
                  {
                    "label": "Dm7",
                    "lh": [
                      "D3"
                    ],
                    "rh": [
                      "F4",
                      "C5"
                    ]
                  },
                  {
                    "label": "G7",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "F4",
                      "B4"
                    ],
                    "sub": "only C moved, to B"
                  },
                  {
                    "label": "Cmaj7",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "E4",
                      "B4"
                    ],
                    "sub": "only F moved, to E"
                  }
                ]
              },
              {
                "title": "The turnaround, voice-led",
                "range": [
                  "G2",
                  "C5"
                ],
                "items": [
                  {
                    "label": "Cmaj7",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "E4",
                      "G4",
                      "B4"
                    ]
                  },
                  {
                    "label": "Am7",
                    "lh": [
                      "A2"
                    ],
                    "rh": [
                      "E4",
                      "G4",
                      "C5"
                    ]
                  },
                  {
                    "label": "Dm7",
                    "lh": [
                      "D3"
                    ],
                    "rh": [
                      "F4",
                      "A4",
                      "C5"
                    ]
                  },
                  {
                    "label": "G7",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "F4",
                      "G4",
                      "B4"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "title": "15 · Color chords: sus, add9, slash chords, and borrowed chords",
            "intro": "Week 17. These small changes are where much of the beauty in modern piano playing comes from. Each one changes or adds a single note to a chord you already know.",
            "columns": [
              "Symbol",
              "From C",
              "How it’s built",
              "Use it for"
            ],
            "rows": [
              [
                "Csus2",
                "C–D–G",
                "replace the 3rd with the 2nd",
                "an open, modern sound"
              ],
              [
                "Csus4",
                "C–F–G",
                "replace the 3rd with the 4th",
                "suspense that resolves to C"
              ],
              [
                "Cadd9",
                "C–E–G–D",
                "add the 9th, a D above",
                "a shimmering ballad sound"
              ],
              [
                "C6",
                "C–E–G–A",
                "add the 6th",
                "warm, vintage endings"
              ],
              [
                "C/E",
                "C chord, E in the bass",
                "chord / bass note",
                "smooth, walking bass lines"
              ],
              [
                "Fm in C (iv)",
                "F–A♭–C",
                "borrowed from C minor",
                "bittersweet, cinematic"
              ]
            ],
            "paragraphs": [
              "The borrowed iv chord is one of the most beautiful moves in music. In a major key, play the IV chord, then make it minor, then go home: C–F–Fm–C. Only one note changes at each step (A, then A♭, then G).",
              "A descending bass with slash chords: C, G/B, Am, Am/G, F. The left hand walks down C3, B2, A2, G2, F2 while the right hand barely moves. You’ve heard this in many ballads.",
              "Listen for: in the sus4-to-major move, the F sliding down to E should feel like a sigh of relief. With add9, the D rubbing against E should shimmer rather than clash. If it clashes, spread the notes further apart.",
              "Checkpoint: play the descending bass line and the borrowed-iv ending with the pedal, and use at least one color chord in your own I–V–vi–IV."
            ],
            "refs": [
              [
                "musictheory.net · Voicing chords",
                "https://www.musictheory.net/lessons/51"
              ],
              [
                "musictheory.net · Nonharmonic tones",
                "https://www.musictheory.net/lessons/53"
              ]
            ],
            "keyboards": [
              {
                "title": "Color chords on C",
                "range": [
                  "C4",
                  "E5"
                ],
                "items": [
                  {
                    "label": "Csus2",
                    "rh": [
                      "C4",
                      "D4",
                      "G4"
                    ]
                  },
                  {
                    "label": "Csus4",
                    "rh": [
                      "C4",
                      "F4",
                      "G4"
                    ]
                  },
                  {
                    "label": "Cadd9",
                    "rh": [
                      "C4",
                      "E4",
                      "G4",
                      "D5"
                    ]
                  },
                  {
                    "label": "C6",
                    "rh": [
                      "C4",
                      "E4",
                      "G4",
                      "A4"
                    ]
                  }
                ]
              },
              {
                "title": "Try these",
                "range": [
                  "G2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Open Cadd9",
                    "lh": [
                      "C3",
                      "G3"
                    ],
                    "rh": [
                      "D4",
                      "E4",
                      "G4"
                    ],
                    "sub": "the D rubs gently against E"
                  },
                  {
                    "label": "Gsus4",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "C4",
                      "D4",
                      "G4"
                    ],
                    "sub": "then let C fall…"
                  },
                  {
                    "label": "G",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "B3",
                      "D4",
                      "G4"
                    ],
                    "sub": "…to B: resolved"
                  }
                ]
              },
              {
                "title": "Borrowed iv ending: C–F–Fm–C",
                "range": [
                  "F2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ]
                  },
                  {
                    "label": "F",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "C4",
                      "F4",
                      "A4"
                    ]
                  },
                  {
                    "label": "Fm",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "C4",
                      "F4",
                      "Ab4"
                    ],
                    "sub": "A drops to A♭"
                  },
                  {
                    "label": "C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ],
                    "sub": "A♭ falls to G"
                  }
                ]
              },
              {
                "title": "Descending bass: the left hand walks down",
                "range": [
                  "F2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "G4"
                    ]
                  },
                  {
                    "label": "G/B",
                    "lh": [
                      "B2"
                    ],
                    "rh": [
                      "B3",
                      "D4",
                      "G4"
                    ]
                  },
                  {
                    "label": "Am",
                    "lh": [
                      "A2"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "A4"
                    ]
                  },
                  {
                    "label": "Am/G",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "C4",
                      "E4",
                      "A4"
                    ]
                  },
                  {
                    "label": "F",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "C4",
                      "F4",
                      "A4"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "title": "16 · Minor keys",
            "intro": "Week 18. Every major key has a relative minor that uses the same notes but treats its 6th step as home. C major and A minor share all white keys. Natural minor follows the pattern whole, half, whole, whole, half, whole, whole. Harmonic minor raises the 7th step, G to G♯ in A minor. That makes the V chord major (E–G♯–B), so it pulls hard back to A minor.",
            "columns": [
              "Numeral",
              "Chord in A minor",
              "Notes"
            ],
            "rows": [
              [
                "i",
                "Am",
                "A–C–E"
              ],
              [
                "ii°",
                "Bdim",
                "B–D–F"
              ],
              [
                "III",
                "C",
                "C–E–G"
              ],
              [
                "iv",
                "Dm",
                "D–F–A"
              ],
              [
                "V (from harmonic minor)",
                "E",
                "E–G♯–B"
              ],
              [
                "VI",
                "F",
                "F–A–C"
              ],
              [
                "VII",
                "G",
                "G–B–D"
              ]
            ],
            "paragraphs": [
              "Progressions to play, voice-led, with the pedal: i–iv–V–i (Am, Dm, E, Am) is classical and dramatic. i–VI–III–VII (Am, F, C, G) is epic and widely used in pop and film. i–VII–VI–V (Am, G, F, E) is the descending “Andalusian” pattern heard in flamenco.",
              "Other relative pairs: G major and E minor, F major and D minor, D major and B minor. Find each relative minor by going down three half steps from the major key’s name.",
              "Listen for: in A harmonic minor, play F, G♯, A. That wide step from F to G♯ gives the scale its exotic color, and the G♯ makes A sound like home.",
              "Checkpoint: A natural and harmonic minor scales, plus all three progressions, voice-led and pedaled at 70."
            ],
            "refs": [
              [
                "musictheory.net · The minor scales",
                "https://www.musictheory.net/lessons/22"
              ],
              [
                "musictheory.net · Composing with minor scales",
                "https://www.musictheory.net/lessons/50"
              ]
            ],
            "keyboards": [
              {
                "title": "A harmonic minor (right hand)",
                "wide": true,
                "range": [
                  "A3",
                  "A4"
                ],
                "items": [
                  {
                    "label": "A B C D E F G♯ A",
                    "rh": [
                      "A3",
                      "B3",
                      "C4",
                      "D4",
                      "E4",
                      "F4",
                      "G#4",
                      "A4"
                    ],
                    "fingers": {
                      "A3": 1,
                      "B3": 2,
                      "C4": 3,
                      "D4": 1,
                      "E4": 2,
                      "F4": 3,
                      "G#4": 4,
                      "A4": 5
                    },
                    "sub": "the G♯ pulls up to A"
                  }
                ]
              },
              {
                "title": "i–iv–V–i in A minor, voice-led",
                "range": [
                  "E2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Am",
                    "lh": [
                      "A2"
                    ],
                    "rh": [
                      "A3",
                      "C4",
                      "E4"
                    ]
                  },
                  {
                    "label": "Dm",
                    "lh": [
                      "D3"
                    ],
                    "rh": [
                      "A3",
                      "D4",
                      "F4"
                    ]
                  },
                  {
                    "label": "E",
                    "lh": [
                      "E2"
                    ],
                    "rh": [
                      "G#3",
                      "B3",
                      "E4"
                    ],
                    "sub": "G♯ from harmonic minor"
                  },
                  {
                    "label": "Am",
                    "lh": [
                      "A2"
                    ],
                    "rh": [
                      "A3",
                      "C4",
                      "E4"
                    ]
                  }
                ]
              },
              {
                "title": "i–VI–III–VII, voice-led",
                "range": [
                  "F2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Am",
                    "lh": [
                      "A2"
                    ],
                    "rh": [
                      "A3",
                      "C4",
                      "E4"
                    ]
                  },
                  {
                    "label": "F",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "A3",
                      "C4",
                      "F4"
                    ]
                  },
                  {
                    "label": "C",
                    "lh": [
                      "C3"
                    ],
                    "rh": [
                      "G3",
                      "C4",
                      "E4"
                    ]
                  },
                  {
                    "label": "G",
                    "lh": [
                      "G2"
                    ],
                    "rh": [
                      "G3",
                      "B3",
                      "D4"
                    ]
                  }
                ]
              }
            ]
          },
          {
            "title": "17 · Reading music",
            "intro": "Start in week 5 and do about 5 minutes a day alongside everything else. You don’t need notation to play from chord charts, but reading opens up all written piano music. Piano uses the grand staff: the treble clef on top, usually for the right hand, and the bass clef below, usually for the left. Middle C sits on its own short line between them.",
            "paragraphs": [
              "The landmark method: memorize a few anchor notes, then read everything else as a step (next line or space) or a skip from the nearest anchor. Good anchors are middle C, treble G (the second line, where the clef’s curl wraps), and bass F (the fourth line, between the bass clef’s two dots).",
              "Daily practice: 5 minutes of the note-identification trainer covering both clefs, then read one line of very easy music slowly, saying the note names before you play them. A key signature at the start of each line tells you which notes are sharp or flat throughout the piece.",
              "First real pieces: Friedrich Burgmüller’s 25 Easy and Progressive Studies, Op. 100, written for students and free on IMSLP in public-domain editions. No. 1, La candeur, is a lovely first goal once you can read both clefs slowly.",
              "Checkpoint: 20 notes in a row on the trainer in each clef, each in about three seconds or less."
            ],
            "code": "TREBLE CLEF (usually right hand)\nlines, bottom to top:   E G B D F\n                        Every Good Boy Does Fine\nspaces, bottom to top:  F A C E   (FACE)\n\nBASS CLEF (usually left hand)\nlines, bottom to top:   G B D F A\n                        Good Boys Do Fine Always\nspaces, bottom to top:  A C E G\n                        All Cows Eat Grass",
            "refs": [
              [
                "musictheory.net · The staff, clefs, and ledger lines",
                "https://www.musictheory.net/lessons/10"
              ],
              [
                "musictheory.net · Note identification",
                "https://www.musictheory.net/exercises/note"
              ],
              [
                "IMSLP · Burgmüller, 25 Études faciles et progressives, Op. 100",
                "https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)"
              ]
            ],
            "keyboards": [
              {
                "title": "The three reading landmarks on the keyboard",
                "wide": true,
                "range": [
                  "C3",
                  "B4"
                ],
                "items": [
                  {
                    "label": "Bass F · Middle C · Treble G",
                    "lh": [
                      "F3"
                    ],
                    "rh": [
                      "C4",
                      "G4"
                    ],
                    "sub": "F3 is the bass clef’s 4th line, C4 sits between the staves, and G4 is the treble clef’s 2nd line"
                  }
                ]
              }
            ]
          },
          {
            "title": "18 · Capstone: arrange Amazing Grace beautifully",
            "intro": "Weeks 19–20. Put everything together. Start from the melody and chords in chapter 12 and build a full arrangement, one layer at a time. Move the melody up an octave, so the pickup is G4 and bar 1 starts on C5. That leaves room for the left hand below.",
            "paragraphs": [
              "Layer 1, waltz bass: left hand pattern 6 from chapter 11. For C, play C3 then E3+G3 twice. For F, play F2 then A2+C3. For G, play G2 then B2+D3.",
              "Layer 2, fill the right hand: on beat 1 of each bar, add one or two chord tones under the melody note, as in chapter 12.",
              "Layer 3, pedal: change it on beat 1 of every bar using legato pedaling.",
              "Layer 4, recolor a few chords. Bar 6 (“wretch”): Am instead of C. Bar 8 (“I”): Em instead of G. Bar 13 (“blind”): Am. Each of these chords contains the melody note on beat 1, so it fits, but now the harmony has shadows. Bar 14 (“now I”): play C/G (C chord over a G bass) for two beats, then G7 on beat 3. That’s the classic way into a final cadence.",
              "Layer 5, intro and ending: begin by playing bars 13–16 softly as an introduction. For the second time through, switch the left hand to the flowing pattern C3–G3–C4–G3–C4–G3 in eighth notes and play mf. At the end, slow down over the last two bars, add the borrowed-iv tag F–Fm–C from chapter 15, and roll the final Cadd9 from the bottom note up. Let it ring.",
              "Dynamics plan: first verse mp, second verse mf with the fuller left hand, last line back to p.",
              "Listen for: the melody always on top and singing, the bass changing cleanly on beat 1, and no pedal blur. Then the real test: does it make you want to keep listening?",
              "Checkpoint: record the full arrangement and play it next to the recording you made on day one. That difference is the course."
            ],
            "code": "ARRANGEMENT MAP (3/4, key of C)\nIntro    bars 13-16, p, simple roots\nVerse 1  mp, waltz bass, melody + chord tones\nVerse 2  mf, flowing eighth-note bass,\n         recolored chords (Am, Em, Am, C/G-G7)\nEnding   rit., F - Fm - Cadd9 (rolled), let ring",
            "refs": [
              [
                "Hymnary.org · NEW BRITAIN (free score)",
                "https://hymnary.org/tune/new_britain"
              ]
            ],
            "keyboards": [
              {
                "title": "Waltz bass for the arrangement (left hand)",
                "range": [
                  "F2",
                  "B3"
                ],
                "items": [
                  {
                    "label": "C",
                    "lh": [
                      "C3",
                      "E3",
                      "G3"
                    ],
                    "sub": "C3, then E3+G3"
                  },
                  {
                    "label": "F",
                    "lh": [
                      "F2",
                      "A2",
                      "C3"
                    ],
                    "sub": "F2, then A2+C3"
                  },
                  {
                    "label": "G",
                    "lh": [
                      "G2",
                      "B2",
                      "D3"
                    ],
                    "sub": "G2, then B2+D3"
                  }
                ]
              },
              {
                "title": "The ending: F, Fm, then a rolled Cadd9",
                "range": [
                  "F2",
                  "B4"
                ],
                "items": [
                  {
                    "label": "F",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "C4",
                      "F4",
                      "A4"
                    ]
                  },
                  {
                    "label": "Fm",
                    "lh": [
                      "F2"
                    ],
                    "rh": [
                      "C4",
                      "F4",
                      "Ab4"
                    ]
                  },
                  {
                    "label": "Cadd9",
                    "lh": [
                      "C3",
                      "G3"
                    ],
                    "rh": [
                      "D4",
                      "E4",
                      "G4"
                    ],
                    "sub": "roll from the bottom up and let it ring"
                  }
                ]
              }
            ]
          },
          {
            "title": "19 · Where to go next",
            "intro": "After the capstone, you have the core toolkit: keys, rhythm, scales, chords in any key, voice leading, accompaniment patterns, color chords, pedal, and basic reading. From here, progress comes from repertoire and repetition.",
            "columns": [
              "Next months",
              "Focus",
              "How"
            ],
            "rows": [
              [
                "Months 6–7",
                "Songs you love",
                "Find a chord chart, then arrange it with the chapter 18 method: melody, bass pattern, voicing, color, pedal."
              ],
              [
                "Months 6–9",
                "Reading",
                "Burgmüller Op. 100, Nos. 1–5, a few bars a day, hands separately first."
              ],
              [
                "Ongoing",
                "Ear",
                "Pick out melodies by ear starting from the first note, and identify progressions in songs you hear."
              ],
              [
                "Ongoing",
                "Technique",
                "Scales in all 12 keys, and two-octave arpeggios of C, G, and F."
              ],
              [
                "Once or twice",
                "Check-up",
                "A few lessons with a teacher to check posture and tension. Small habits are easier to fix early."
              ]
            ],
            "paragraphs": [
              "Keep the daily 30 minutes and the weekly recording. Every few weeks, replay an old recording. Hearing your progress is the best motivation there is.",
              "Further theory to explore when you’re ready: phrases and cadences in depth, nonharmonic tones (the passing and neighbor notes that decorate melodies), and an analysis of the first movement of Beethoven’s Moonlight Sonata, all in the musictheory.net lessons."
            ],
            "refs": [
              [
                "musictheory.net · All lessons",
                "https://www.musictheory.net/lessons"
              ],
              [
                "musictheory.net · All exercises",
                "https://www.musictheory.net/exercises"
              ],
              [
                "musictheory.net · Analysis: Moonlight Sonata",
                "https://www.musictheory.net/lessons/122"
              ]
            ]
          }
        ]
      },
      steps: [
        step("Start today", "Read chapter 1, record one minute of what you can play now, then do the five-finger exercise in chapter 2."),
        step("Part 1 · Foundations (weeks 1–4)", "Posture and finger numbers, sharps and flats, steady rhythm with a metronome, and major scales in six keys."),
        step("Part 2 · Harmony (weeks 5–10)", "Intervals, the four triad qualities, the seven chords of a key, common progressions, and smooth voice leading."),
        step("Part 3 · Making it musical (weeks 11–14)", "Left-hand accompaniment patterns, melody on top with Amazing Grace, dynamics, voicing, and the sustain pedal."),
        step("Part 4 · Color (weeks 15–18)", "Seventh chords, sus and add9 chords, slash and borrowed chords, minor keys, and reading the grand staff."),
        step("Part 5 · Your first arrangement (weeks 19–20+)", "Arrange Amazing Grace in layers, record it, and compare it with your day-one recording.")
      ],
      sources: [source("musictheory.net · Lessons", "https://www.musictheory.net/lessons"), source("musictheory.net · Exercises and ear training", "https://www.musictheory.net/exercises"), source("Hymnary.org · NEW BRITAIN (Amazing Grace tune, public domain)", "https://hymnary.org/tune/new_britain"), source("IMSLP · Burgmüller, Op. 100", "https://imslp.org/wiki/25_%C3%89tudes_faciles_et_progressives,_Op.100_(Burgm%C3%BCller,_Friedrich)")]
    },
    {
      id: "blog", title: "Learn to write well", category: "Learn",
      description: "A nonfiction writing workshop on turning a thought into a clear, convincing piece.",
      research: {
        "title": "How to put a thought into words",
        "reviewed": "December 4, 2026",
        "lead": "Bring one thought you keep trying to explain. You’ll work it into a piece another person can follow, question, and remember. Along the way, we’ll develop one ordinary observation from your list into a finished essay.",
        "sections": [
          {
            "title": "Find the question inside the thought",
            "paragraphs": [
              "Suppose you open a notebook and write, “To-do lists make me feel behind.” You have a feeling and a suspect. You haven’t established what the list did. Stay with the part you can inspect. On one list, “get car insurance” sits beside “learn piano.” What would count as finishing each one?",
              "A policy has an effective date. Getting better at the piano can continue for the rest of your life. The same empty box could mean you still need insurance or that you’ve spent a year practicing. Now you have a question worth writing about: what information disappears when we give those two activities the same mark?",
              "Try this when you have too many thoughts. Write one sentence beginning “I used to think…” and another beginning “Then I noticed…” The distance between those sentences is often where your piece lives. If you can’t fill in the second one yet, spend an afternoon looking before you spend an evening polishing."
            ],
            "practice": [
              "Write your raw thought exactly as you would say it. Underneath, name the detail that made you think it. What question does that detail raise?",
              "Could a curious reader give a different answer? A question with only one respectable answer may already be a sermon."
            ],
            "refs": [
              [
                "Harvard College Writing Center · asking analytical questions",
                "https://writingcenter.fas.harvard.edu/asking-analytical-questions"
              ]
            ]
          },
          {
            "title": "Write to someone who has a reason to care",
            "paragraphs": [
              "A friend discouraged about piano and a designer building a checklist might both care about the same observation. Your friend wants a fairer way to judge the week. The designer needs to decide what to put on a screen. Changing the reader changes what belongs in the piece.",
              "Imagine sending your friend this: “Before you count the boxes left on Sunday, look at what you asked them to measure.” To the designer you might write: “Under ‘learn piano,’ give me a place to enter what I played today. Tomorrow I want to know where I left off.” Both versions grow from the same thought. One offers a way to reconsider a judgment. The other proposes a concrete change.",
              "Nonfiction can also simply explain. “A checkbox records a finish. A practice log records a sequence.” That pair of sentences could open an essay for someone trying to understand the difference. You need a reason for the reader to keep going. You don’t always need an opponent."
            ],
            "practice": [
              "Choose one reader. Write what they probably think now and what you hope they’ll see after reading. Draft an opening for them. Then try the same idea as a two-sentence email asking for a decision.",
              "Which detail did you add or remove when the audience changed? If both versions sound identical, imagine what question each reader would ask you aloud."
            ],
            "refs": []
          },
          {
            "title": "Earn the distance between evidence and claim",
            "paragraphs": [
              "Consider the jump from “my piano entry is still unchecked” to “to-do lists stop people from learning.” The first sentence reports a mark on a page. The second makes a causal claim about a population. Even a beautifully described page can’t carry that weight.",
              "A more precise claim is also more interesting: “If all I record is whether I’ve finished learning piano, I can’t tell from my list whether I played today.” The evidence is available to the reader. Imagine two otherwise identical lists, one belonging to someone who practiced for an hour and one to someone who never touched the keys. Both piano boxes are empty. That thought experiment shows exactly what the mark leaves out.",
              "Learn to distinguish kinds of evidence. A practice log can document sessions. An interview can reveal how a player says the list felt. A comparison across time might suggest a pattern. Each answers a different question. After your best piece of evidence, silently ask, “How does this get me to my claim?” The answer often deserves a sentence in the draft."
            ],
            "practice": [
              "Copy your boldest sentence. Write the strongest detail you can offer for it, then the sentence explaining how the detail supports the claim.",
              "Circle any verb that asserts a cause or a motive. What other explanation could fit your evidence?"
            ],
            "refs": [
              [
                "Harvard College Writing Center · evidence and analysis",
                "https://writingcenter.fas.harvard.edu/anatomy-body-paragraph"
              ]
            ]
          },
          {
            "title": "Arrange paragraphs in the reader’s order",
            "paragraphs": [
              "You may discover your point in paragraph six. Your reader has no obligation to repeat your five-paragraph search. Begin where they can see what prompted it.",
              "Compare two openings. “Productivity is a subject that many people think about in everyday life.” A reader could agree with every word and feel no curiosity. Try instead: “Get car insurance. Learn piano. Each takes one line. Imagine coming back a year from now. What would let you cross each one out?” The reader now has a small puzzle and the evidence needed to work on it.",
              "Plan the middle by listening for questions. After seeing the two entries, a reader might ask what each box measures. Once you explain the difference, they might think of a pianist who happily checks off each practice session. Once you address that, they may want a better way to record progress. That sequence gives three paragraphs three different jobs. A transition such as “Furthermore” can connect their grammar. Only the underlying questions can connect their reasoning."
            ],
            "practice": [
              "Draft your first paragraph. Write the most natural reader question in the margin. Make the next paragraph answer it, then repeat once.",
              "Describe each paragraph’s job in five words. If two have the same job, try combining them. If the third answers a question no one has raised, supply the missing step."
            ],
            "refs": []
          },
          {
            "title": "Make a sentence sound like a person thinking",
            "paragraphs": [
              "Read this aloud: “The implementation of a differentiation between task types enables a more accurate evaluation of progress.” There’s a person somewhere in that sentence, making a judgment, but most of the action has disappeared into nouns. Try: “When I separate errands from practice, I can see what I finished and what I’m getting better at.” A reader can now follow the person doing the thinking.",
              "Sentence endings control emphasis. “The box would look the same after a year of playing” leaves the ear on the effort. “After a year of playing, the box would still be empty” leaves it on the record. Neither arrangement is inherently better. Choose by looking at the sentence that follows. If the next sentence examines the box, the second version has already put it in the reader’s hand.",
              "Repetition can make a difficult thought easier to follow. “A practice log records the passage I played. That passage gives me a place to begin tomorrow.” Repeating passage spares the reader the work of identifying a new phrase that means the same thing. Save your surprising word for the discovery."
            ],
            "practice": [
              "Find one sentence you wouldn’t say to a thoughtful friend. Restore its subject and verb. Write two versions with different words at the end.",
              "Read each version into the sentence that follows. Which one makes the next thought easier to enter?"
            ],
            "refs": []
          },
          {
            "title": "Close reading: what a pronoun can do",
            "paragraphs": [
              "At an Independence Day celebration in Rochester on July 5, 1852, Frederick Douglass asked his audience to confront slavery and the meaning of national freedom. One sentence turns on two ordinary pronouns.",
              "“This Fourth of July is yours, not mine.”",
              "Try an intentionally flat paraphrase: “People experience the national holiday differently.” That paraphrase could describe neighbors with different picnic traditions. Douglass addresses the listeners in front of him. “Yours” puts the celebration in their possession. “Mine” makes us hear the person it excludes. The short sentence carries such weight because the address has already examined the liberty the occasion celebrates.",
              "Borrow the precision of the choice. When you write “we all struggle to find time,” which people have you gathered into “we”? A person picking among hobbies and a person working a second shift have very different claims on an hour. Returning to “I” can make a sentence narrower, truer, and more forceful. Read Douglass’s surrounding paragraphs to hear how he earns that turn."
            ],
            "practice": [
              "Circle one “we,” “people,” or “everyone” in your draft. Try the sentence once with a named group and once from your own point of view.",
              "Which version can you support? Which lets the reader see something the other conceals?"
            ],
            "refs": [
              [
                "Douglass · full address",
                "https://www.presidency.ucsb.edu/documents/what-the-slave-the-fourth-july"
              ],
              [
                "Smithsonian · historical context",
                "https://nmaahc.si.edu/explore/stories/nations-story-what-slave-fourth-july"
              ]
            ]
          },
          {
            "title": "Let an intelligent objection improve the idea",
            "paragraphs": [
              "Suppose your draft says, “A checkbox is useless for learning piano.” A pianist replies, “I put a check beside every day I practice. Seeing a week of checks gets me back to the bench.” Give this reader the courtesy of being right. A checkbox can record a session perfectly well.",
              "Now rewrite: “A box for Tuesday’s practice tells me whether I sat down. A box for ‘learn piano’ gives me no such information.” The pianist has helped you name the real problem: the scale of the entry. Your revised idea works even for a reader who likes checklists.",
              "A productive objection often tells you where your claim stops being true. Reach for it while drafting. If you wait until the conclusion, you may discover that your best paragraph belongs near the beginning."
            ],
            "practice": [
              "Write the strongest objection a person with experience could make. Give them a concrete example. Rewrite your claim so it accounts for that example.",
              "Can you point to the word or condition that changed? If nothing moved, ask whether you gave your imaginary reader an argument worth making."
            ],
            "refs": [
              [
                "Harvard College Writing Center · counterargument",
                "https://writingcenter.fas.harvard.edu/counterargument"
              ]
            ]
          },
          {
            "title": "Model essay: What an empty box can tell you",
            "paragraphs": [
              "Put “get car insurance” and “learn piano” on adjacent lines. Leave a little square beside each one. A year from now, what would count as good news?",
              "For the car, the answer is straightforward. There’s a policy with your name on it and a date when coverage begins. You can put down the pen. For piano, imagine that you can now hear a chord change coming and find the next chord without looking at your hands. That would have been extraordinary a year ago. The little square is still empty.",
              "A pianist could reasonably object that checking off a practice session helps get her to the bench. Of course it does. She has given the box a question it can answer: did I play today? The trouble begins when a mark meant to record one afternoon is asked to pass judgment on a whole education.",
              "I’d keep “learn piano” on the list. There’s something worth preserving about the size of that wish. Underneath it I’d leave room for a date and a few words: changed chords without stopping. When I opened the list again, I’d know where to put my hands."
            ],
            "practice": [
              "Read the original model above twice. On the second pass, find the puzzle, the evidence, the objection, and the small change the writer finally proposes. Try replacing the last line with “Everyone should set better goals.” What does that version lose?",
              "Write two endings for your own piece. End one with an implication; end the other with a detail from the opening whose meaning has changed. Choose the one that earns its place."
            ],
            "refs": []
          },
          {
            "title": "Revise with evidence from a real reader",
            "paragraphs": [
              "Your first assignment is 350–600 words explaining a distinction you wish someone had made for you sooner. Give the reader one example they could inspect, one reasonable objection, and an ending that shows what changes once they see the distinction. The word range gives you a manageable piece to revise.",
              "Set the draft aside. Later, write a short description of what each paragraph actually does. Read those descriptions alone. Repeated jobs suggest a cut or a merger. A leap suggests an explanation the reader still needs. A discovery buried in the last paragraph may deserve the first. Make one structural change before touching the adjectives.",
              "Give the piece to one reader without explaining what you meant. Ask them to tell you the point in their own words, mark where they first believed you, and underline the sentence they read twice. Compare their account with your intention. A misreading is evidence about the draft. You still get to choose the repair.",
              "Make a second draft and keep the first. Write a two-sentence editor’s note naming the change that helped most and why. Next week, use the same process on a different form: explain an idea in an email, make a proposal to a group, or publish a short essay. Track the revision habit that travels across all three."
            ],
            "practice": [
              "Draft your assignment here, then append your reader’s observations and your revised version.",
              "Could your reader state the central idea, name the example that supports it, and tell you why it matters? Start your next revision at the first place their answer diverges from yours."
            ],
            "refs": [
              [
                "UW–Madison Writing Center · reverse outlining",
                "https://writing.wisc.edu/handbook/processandstructure/reverseoutlines/"
              ]
            ]
          }
        ]
      },
      steps: [], sources: []
    },
    {
      id: "speak", title: "Learn to speak well", category: "Learn",
      description: "How to plan, structure, and deliver what you say so people follow it, believe it, and remember it, from a toast to a talk to a hard conversation.",
      research: {
        "title": "How to be worth listening to",
        "reviewed": "December 5, 2026",
        "lead": "Strong speakers aren’t born with a different voice. They decide what they want the listener to walk away with, build the talk around that, and practice delivering it out loud until the delivery stops getting in the way. This guide follows the order a rhetoric course would: what the listener needs, what to say, how to arrange it, how to persuade, how to use your voice and body, how to handle nerves and questions, and how to practice. Each chapter ends with a drill. Do them out loud, because reading about speaking does about as much as reading about swimming.",
        "practiceLabel": "Out loud",
        "sections": [
          {
            "title": "The listener can’t scroll back",
            "paragraphs": [
              "A reader who loses the thread can reread the paragraph. A listener can’t. Whatever they miss is gone, and while they try to recover it they miss the next sentence as well. Nearly every rule in this guide follows from that. Spoken language needs more repetition, shorter sentences, clearer signposts, and one main idea where a page could carry four.",
              "The second problem is that you already know what you mean. In a 1990 Stanford study, people tapped the rhythm of a well-known song on a table and predicted that listeners would name it half the time. Listeners got about one in forty. The tappers could hear the melody in their heads; the listeners heard knocking. Chip and Dan Heath call this the curse of knowledge. When you explain your work, your plan, or your opinion, you hear the melody. Your audience hears knocking unless you give them the tune.",
              "So the speaker’s job isn’t to say everything true about the subject. It’s to move one particular audience from what they believe now to what you want them to understand or do, in the time you have. Before any talk, toast, pitch, or tough conversation, answer three questions on paper: who is listening, what do they already think, and what should they think, feel, or do when you finish?"
            ],
            "practice": [
              "Pick something you’ll need to explain this week. Write the three answers: who is listening, what they think now, what they should think or do afterward.",
              "If your third answer is “understand my topic,” it’s too vague. Rewrite it as a change you could observe, such as “agree to try the new schedule for two weeks.”"
            ],
            "refs": [
              [
                "Harvard Business Review · Chip and Dan Heath, The Curse of Knowledge",
                "https://hbr.org/2006/12/the-curse-of-knowledge"
              ]
            ]
          },
          {
            "title": "Find your one sentence before anything else",
            "paragraphs": [
              "Classical rhetoric, taught from Cicero to Harvard’s Boylston chair, splits speaking into five jobs: invention (what to say), arrangement (in what order), style (in what words), memory (how to hold it), and delivery (voice and body). Most people jump to delivery because it’s visible. Most weak talks actually fail at invention. The speaker never decided what the point was.",
              "Write your point as one complete sentence with a verb and a stake. “Remote work” is a topic. “Our team should keep two in-office days because that’s when the junior people learn fastest” is a point. A good test is whether a reasonable person could disagree with it or act on it. If you can’t state it in one breath, you don’t know it yet, and the audience won’t find it for you.",
              "Then put it early. Consultants call this the pyramid principle and the military calls it bottom line up front: the answer first, then the reasons, then the evidence for each. Listeners who know where you’re going can file every detail as it arrives. Suspense works for stories. For explanations, recommendations, and updates, give the destination before the route."
            ],
            "practice": [
              "Write your point for a real conversation coming up in one sentence. Read it aloud. Then say it to someone, or to your phone, as the first sentence you speak.",
              "Could a listener repeat it back after hearing it once? Could they disagree with it? If either answer is no, sharpen it."
            ],
            "refs": [
              [
                "Silva Rhetoricae · the five canons of rhetoric",
                "https://rhetoric.byu.edu/"
              ]
            ]
          },
          {
            "title": "Arrange the talk for the ear",
            "intro": "Structure is what lets a listener hold a talk in memory. These patterns cover most situations. Pick one before you write a word.",
            "columns": [
              "Structure",
              "Best for",
              "Shape"
            ],
            "rows": [
              [
                "Point · Reason · Example · Point",
                "Answering a question, a quick opinion",
                "State it, say why, show one case, say it again in fresh words."
              ],
              [
                "What · So what · Now what",
                "Updates, impromptu remarks, meetings",
                "Here’s what happened. Here’s why it matters. Here’s what we do next."
              ],
              [
                "Problem · Solution · Benefit",
                "Pitches and proposals",
                "Make the cost of the problem felt, offer the fix, picture life after it."
              ],
              [
                "Past · Present · Future",
                "Ceremonies, toasts, vision talks",
                "Where we came from, where we stand, where we’re going. Lincoln used it at Gettysburg."
              ],
              [
                "What is · What could be",
                "Inspiring change",
                "Nancy Duarte’s pattern from great speeches: alternate the current reality with the better version, ending on a call to action."
              ]
            ],
            "paragraphs": [
              "Use signposts more than feels natural. “I have three reasons.” “The second reason is harder.” “So here’s where that leaves us.” On a page these look clumsy. Out loud they work like headings, showing the listener the map. Three points is usually right; people remember three far better than five.",
              "Plan the opening and the close word for word, and leave the middle as an outline. The opening earns attention: start with a concrete moment, a surprising number, or a question the audience actually has, never with “Today I’m going to talk about.” The close is what they’ll remember best, so end on your point or your call to action, not on “So, yeah, that’s about it” or “Any questions?” Take questions before your final line, then deliver the close."
            ],
            "practice": [
              "Pick a structure from the table and outline a three-minute talk on something you care about: an opening line written out, three signposted points, a closing line written out.",
              "Say it aloud without notes. Where did you get lost? That’s where a signpost is missing."
            ],
            "refs": [
              [
                "TED · Nancy Duarte, The secret structure of great talks",
                "https://www.ted.com/talks/nancy_duarte_the_secret_structure_of_great_talks"
              ]
            ]
          },
          {
            "title": "Why people believe you: character, feeling, reason",
            "paragraphs": [
              "Aristotle’s Rhetoric names three ways a speaker persuades. Ethos is the listener’s judgment of your character: are you competent, honest, and on their side? Pathos is the state you put them in: do they care about this right now? Logos is the argument itself: does the reasoning hold? Aristotle thought character might be the most powerful of the three, and two thousand years of experience back him up. People weigh the speaker before they weigh the argument.",
              "Ethos isn’t bragging. You build it by showing you understand the audience’s situation, by admitting the strongest objection before they raise it, and by being precise. “Sales rose 11 percent in the two stores that tried it” earns more trust than “Sales went way up.” Conceding a real weakness (“This costs more up front, and here’s why I still think it’s worth it”) makes everything else you say more believable.",
              "Pathos isn’t manipulation either. It means making the stakes concrete enough to feel. A statistic about loneliness informs. A specific person eating dinner alone every night for a month makes people care. Logos then gives them a reason they can defend to themselves later. A talk that is all feeling fades by tomorrow; a talk that is all logic never gets attention in the first place. Use all three, roughly in the order of earning trust, making it matter, and then proving it."
            ],
            "practice": [
              "Take the point from chapter two. Write one sentence that builds trust, one that makes the stakes felt with a specific image or person, and one piece of hard evidence.",
              "Now write the best objection a skeptic would raise and your honest answer. Did including it make the case stronger or weaker?"
            ],
            "refs": [
              [
                "Stanford Encyclopedia of Philosophy · Aristotle’s Rhetoric",
                "https://plato.stanford.edu/entries/aristotle-rhetoric/"
              ]
            ]
          },
          {
            "title": "Tell stories with a choice in the middle",
            "paragraphs": [
              "At Harvard Kennedy School, Marshall Ganz has spent decades teaching public narrative to organizers, students, and candidates. His framework has three parts. A story of self explains why you’re called to this: a moment when you faced a challenge, made a choice, and saw an outcome. A story of us connects that to values the audience shares. A story of now names the urgent challenge, the choice they face today, and the hope of acting.",
              "The engine of every story is challenge, choice, outcome. Without a choice there’s no story, only a series of events. “I worked at a restaurant in college” is a fact. “The night the manager told me to throw out forty untouched meals, I had to decide whether to ask why” is the start of a story. Specific details do the work: the time, the place, what someone actually said. Listeners remember images, not abstractions.",
              "Keep stories short and pointed. A sixty-second story with one clear choice beats a five-minute story with three. Tell it in the present tense if you like (“I’m standing in the kitchen…”) to bring the listener into the moment, and always connect it back to your point in one sentence when it ends. A story whose point you leave the audience to guess often gets guessed wrong."
            ],
            "practice": [
              "List three moments when you made a hard choice. For the strongest one, write the challenge, the choice, and the outcome in one sentence each, plus one sensory detail.",
              "Tell it aloud in under 90 seconds and end with the sentence that ties it to a value or a point. Did you include the choice, or only the events?"
            ],
            "refs": [
              [
                "Harvard Kennedy School · Marshall Ganz, faculty page and public narrative work",
                "https://www.hks.harvard.edu/faculty/marshall-ganz"
              ]
            ]
          },
          {
            "title": "Your voice: breath, pace, pause, emphasis",
            "paragraphs": [
              "Breath powers everything. Shallow chest breathing makes the voice thin and makes you run out of air mid-sentence, which is when people speed up and swallow their endings. Breathe low, so your belly moves rather than your shoulders, and take a breath at each natural break. Speak to the back row even in a small room. Volume reads as confidence, and quiet speech makes people lean away, not in.",
              "Pace and pause are where amateurs and professionals differ most. Conversational English runs roughly 140 to 160 words a minute. Nerves push most people faster. The fix isn’t to talk slowly the whole time but to vary speed: slow down for the important parts, speed up through the familiar ones. Above all, pause. A full two-second silence before your key sentence tells the audience something is coming. A pause after it lets the sentence land. A pause also replaces filler: when you feel an “um” coming, close your mouth and let the silence stand. It feels long to you and sounds deliberate to them.",
              "Emphasis carries meaning. Say “I didn’t say she stole the money” seven times, stressing a different word each time, and you get seven different sentences. In every important line, decide which word carries the meaning and lean on it. Finally, watch your endings. Letting the pitch drop at the end of a statement sounds certain. Letting it rise turns a claim into a question and invites the listener to doubt you."
            ],
            "practice": [
              "Record yourself reading one paragraph of this chapter. Then mark every place to pause and underline one word per sentence to stress. Record it again following your marks.",
              "Compare the two. Count fillers in a minute of unscripted speech, then try another minute replacing each one with a silent pause."
            ],
            "refs": []
          },
          {
            "title": "Your body: stillness, gesture, eye contact",
            "paragraphs": [
              "Audiences judge fast. In a famous Harvard study, Nalini Ambady and Robert Rosenthal showed people silent video clips of college teachers, as short as six seconds. Ratings from those clips predicted the teachers’ end-of-semester evaluations from actual students. Your nonverbal signals reach the audience before your argument does.",
              "Start from stillness. Plant your feet about shoulder-width apart and stop rocking, pacing, or shifting weight. Move with purpose, such as stepping toward the audience for an important point, and otherwise stand still. Let your hands rest at your sides or loosely in front of your waist between gestures, and gesture where your words naturally want to: showing size, counting points, pointing to a contrast. Avoid hands in pockets, crossed arms, and fidgeting with a pen or clicker.",
              "Make eye contact one person and one thought at a time. Finish a sentence or a phrase looking at one person, then move to someone in another part of the room. Sweeping the room without landing on anyone looks nervous; landing feels like conversation. On video, look into the lens, not at the faces on screen. One caution: the popular idea that holding a power pose for two minutes changes your hormones failed to replicate in a larger 2015 study. Good posture helps you look and breathe better, but it isn’t a chemical shortcut."
            ],
            "practice": [
              "Film yourself giving your three-minute talk. Watch once with the sound off. Note every sway, fidget, and moment your eyes left the lens or the room.",
              "Do it again with feet planted, three deliberate gestures, and eye contact held to the end of each thought. Watch the silent version again."
            ],
            "refs": [
              [
                "Ambady and Rosenthal (1993) · Half a minute: predicting teacher evaluations from thin slices",
                "https://doi.org/10.1037/0022-3514.64.3.431"
              ],
              [
                "Ranehill et al. (2015) · Assessing the robustness of power posing",
                "https://doi.org/10.1177/0956797614553946"
              ]
            ]
          },
          {
            "title": "Nerves: call it excitement and get the first minute right",
            "paragraphs": [
              "Nearly everyone gets nervous, including people who speak for a living. The goal isn’t to feel calm. Harvard Business School professor Alison Wood Brooks found that telling yourself to calm down rarely works, because you’re trying to jump from a high-arousal state to a low one. In her experiments, people who said “I am excited” before public speaking, singing, or a math test performed better than those who said “I am calm.” Both anxiety and excitement mean a racing heart. Excitement points it toward opportunity rather than threat.",
              "Preparation is the other cure, and specific preparation beats general rehearsal. Memorize your first thirty seconds cold, since that’s when nerves peak and your brain is least reliable. Once you get through the opening, the adrenaline usually settles. Know your closing line just as well, so you can always find the exit. Visit the room or test the video setup in advance. The fewer surprises, the less your nervous system has to react to.",
              "Shift your focus from yourself to the audience. Anxiety is mostly self-attention: how do I look, what if I forget. The question “what does this person in the third row need from me?” turns your attention outward, which is where it needs to be anyway. And if you blank, pause, look at your notes, or summarize what you just said. The audience will read a calm pause as thinking, not failure."
            ],
            "practice": [
              "Before your next nerve-wracking moment, even a phone call, say out loud: “I am excited.” Notice how it differs from trying to calm down.",
              "Memorize the first thirty seconds of your three-minute talk. Deliver it ten times in a row, including once right after doing twenty jumping jacks to simulate a racing heart."
            ],
            "refs": [
              [
                "Brooks (2014) · Get excited: reappraising pre-performance anxiety as excitement",
                "https://doi.org/10.1037/a0035325"
              ]
            ]
          },
          {
            "title": "Speaking off the cuff and handling questions",
            "paragraphs": [
              "Most of your speaking life is unplanned: a question in a meeting, a toast you didn’t expect to give, an interview. Stanford lecturer Matt Abrahams, whose course and podcast focus on spontaneous speaking, argues that the key is having a structure ready before you need it. When put on the spot, reach for one of the patterns from chapter three. What, so what, now what works for almost anything. Point, reason, example, point handles nearly every question.",
              "Buy yourself a moment. Repeating or paraphrasing a question (“So you’re asking whether this works for small teams”) checks your understanding, lets the room hear it, and gives you three seconds to choose a structure. Then answer the question first, in one sentence, before you explain. Many speakers explain their way toward the answer and lose the listener along the way. Keep answers short. If they want more, they’ll ask.",
              "Hostile or loaded questions have a pattern too. Acknowledge the concern behind the question without repeating its loaded words, answer the fair part directly, and bridge to the point you want to make. If you don’t know the answer, say so plainly, then say how you’ll find out or what you do know. “I don’t know, but I’ll find out and email you by Friday” builds more credibility than a confident guess that turns out wrong."
            ],
            "practice": [
              "Have a friend, or a list of random questions, fire a prompt at you. Answer in 60 seconds using What, so what, now what. Do five a day for a week.",
              "Record one and check: did you answer in your first sentence? Did you stop when the answer was done?"
            ],
            "refs": [
              [
                "Stanford Graduate School of Business · Matt Abrahams, Think Fast, Talk Smart",
                "https://www.gsb.stanford.edu/insights/think-fast-talk-smart-podcast"
              ]
            ]
          },
          {
            "title": "Speaking well in conversation",
            "paragraphs": [
              "Being an effective speaker matters most in ordinary conversation, where the audience is one person and it’s your turn about half the time. Alison Wood Brooks teaches a popular Harvard Business School course on conversation and sums up her research with four letters, TALK: topics (preparing things worth discussing and knowing when to change the subject), asking (questions), levity (lightness and humor), and kindness (paying attention to the other person’s experience).",
              "Of these, questions have the strongest evidence. In studies by Brooks and colleagues, people who asked more questions, especially follow-up questions that build on what the other person just said, were liked more by their conversation partners and, in speed dating, got more second dates. Follow-ups show you were listening. Most people underestimate how much others will enjoy being asked.",
              "Good conversationalists also manage their turns. Answer, then hand the conversation back. Don’t answer every story with a bigger story of your own, which researchers call a shift response, when a support response like “What happened next?” keeps the other person going. Notice when you’ve been talking for more than a minute or two without a pause, and stop to check in."
            ],
            "practice": [
              "In your next three conversations, ask at least two follow-up questions that start from something the other person just said.",
              "Afterward, notice: how much did you learn? How did the other person seem to respond? Did you catch yourself making a shift response?"
            ],
            "refs": [
              [
                "Harvard Business Review · Brooks and John, The Surprising Power of Questions",
                "https://hbr.org/2018/05/the-surprising-power-of-questions"
              ],
              [
                "Huang et al. (2017) · It doesn’t hurt to ask: question-asking increases liking",
                "https://doi.org/10.1037/pspi0000097"
              ]
            ]
          },
          {
            "title": "Close reading: two minutes at Gettysburg",
            "paragraphs": [
              "On November 19, 1863, Edward Everett, the most celebrated orator in the country, spoke at the dedication of the Gettysburg cemetery for about two hours. Abraham Lincoln followed with 272 words that took roughly two minutes. The next day Everett wrote to him: “I should be glad if I could flatter myself that I came as near to the central idea of the occasion, in two hours, as you did in two minutes.”",
              "Look at the arrangement. Lincoln moves through past (“Four score and seven years ago our fathers brought forth”), present (“Now we are engaged in a great civil war”), and future (“that this nation, under God, shall have a new birth of freedom”). It’s the simplest structure there is, and the audience never wonders where they are.",
              "Look at the rhythm. “We can not dedicate — we can not consecrate — we can not hallow — this ground.” Three phrases, each one more sacred than the last, then a turn: the soldiers have already done it. The speech ends on another triplet, “of the people, by the people, for the people,” where the repeated word does the work and the changing small words carry the meaning. Lincoln also keeps the words short. Most of them have a single syllable, which makes them easy to hear and hard to forget.",
              "Borrow the discipline, not the grandeur. Lincoln knew his one sentence: the living must finish the work the dead began. Everything in the speech serves it. Before your next talk, ask what you could cut and still say the central idea. Then read the full text aloud, slowly, and notice where you naturally pause."
            ],
            "practice": [
              "Read the Gettysburg Address aloud twice, once fast and once with a full pause at every dash and period. Record both.",
              "Write your own 150-word remarks for a real occasion using past, present, future and one deliberate triplet. Deliver it in under 75 seconds."
            ],
            "refs": [
              [
                "Abraham Lincoln Online · text of the Gettysburg Address",
                "https://www.abrahamlincolnonline.org/lincoln/speeches/gettysburg.htm"
              ],
              [
                "Library of Congress · The Gettysburg Address exhibition",
                "https://www.loc.gov/exhibits/gettysburg-address/"
              ]
            ]
          },
          {
            "title": "How to practice so it actually changes",
            "paragraphs": [
              "Anders Ericsson’s research on expertise found that what separates top performers isn’t total hours but deliberate practice: working on one specific weakness at a time, at the edge of your ability, with fast feedback. Running through your talk ten times the same way mostly rehearses your habits. Working on one thing per take, such as pausing before the key line, starting without “so,” or holding eye contact to the end of each sentence, actually changes them.",
              "Your phone is the best coach you have. Record, watch, choose one thing, and record again. It’s uncomfortable at first because almost no one likes hearing their own voice, but the discomfort fades within a week and the feedback doesn’t. The Record yourself talking guide in this collection gives you a ten-minute daily loop to build on.",
              "Practice in conditions closer to the real thing as you go. Stand up. Speak at full volume. Rehearse in front of one friend, then three. Seek out low-stakes chances to speak, such as offering the toast, asking the first question at a talk, or joining a Toastmasters club, so that high-stakes moments feel familiar. A month of short daily practice will do more than any amount of reading, including this guide."
            ],
            "practice": [
              "Plan four weeks. Week 1: ten-minute recording loop daily, focused on fillers and pauses. Week 2: structure, with one impromptu answer a day. Week 3: a story with a choice in the middle, told to three people. Week 4: deliver your three-minute talk to a live audience.",
              "At the end, play your first recording next to your last. Write down the three biggest differences."
            ],
            "refs": [
              [
                "Ericsson, Krampe and Tesch-Römer (1993) · The role of deliberate practice in the acquisition of expert performance",
                "https://doi.org/10.1037/0033-295X.100.3.363"
              ]
            ]
          }
        ]
      },
      steps: [], sources: []
    },
    {
      id: "acting", title: "Try acting", category: "Create",
      description: "Rehearse twelve lines from Twelfth Night and film two different readings of the same words.",
      steps: [
        step("Start today · 20 minutes", "Open Act 1, scene 5 of Twelfth Night on the Folger Shakespeare Library site, which is free to read, and find Folger line 270, Olivia’s “Why, what would you?” Your scene runs from there through Olivia’s reply about ten lines later, “You might do much. What is your parentage?” Read it aloud three times, then work through the steps below and film two takes before the day is over."),
        step("Meet the scene", "Viola, shipwrecked and disguised as a young man named Cesario, works for Duke Orsino. Orsino loves Olivia, who keeps refusing him, so he sends Cesario to woo her on his behalf. The catch is that Viola has fallen in love with Orsino herself. When Olivia asks what Cesario would do in Orsino’s place, Viola answers with the willow-cabin speech, nine lines beginning “Make me a willow cabin at your gate.” A few words to know: a willow was a traditional sign of rejected love, “cantons” are songs, “contemnèd” means scorned, and the “babbling gossip of the air” is an echo. Before you act anything, say each line in your own plain words."),
        step("What Viola wants", "On the surface, Viola wants Olivia to picture devotion so vividly that she softens toward Orsino. Underneath, every image is what Viola herself would do for Orsino. She is confessing her own love under someone else’s name. The irony, which Olivia’s next line shows, is that the speech works too well: Olivia starts falling for Cesario. Pick one plain sentence for what Viola wants from Olivia right now, such as “I want you to feel what you’re refusing.”"),
        step("Set up your space", "Prop your phone at eye level, horizontal, about four feet away, with a window or lamp in front of you rather than behind. Put a sticky note just beside the lens and treat it as Olivia’s face. Record Olivia’s two short lines into a voice memo so you have someone to answer, or simply read them aloud yourself before and after the speech."),
        step("Give the words a purpose", "Take 1 is to persuade. You’re on a job for Orsino. Speak straight to the sticky note and build: each image is bigger than the last, from a hut at the gate, to songs at night, to her name echoing off the hills. Let “Cry out ‘Olivia!’” be the peak, then close the deal on “But you should pity me.” Pause only where Viola changes tactics, and watch Olivia’s imagined face for a response."),
        step("Change one choice", "Take 2 is to confess. Same words, but this time Viola’s own feelings leak through. Start as though you’re still doing the job, then let the images become personal. Your eyes can drift off Olivia as you picture someone else. Get quieter rather than louder, and let “Olivia!” come out almost as a different name. On “But you should pity me,” catch yourself. Have you just said too much? Change nothing else: same position, same light, same lines."),
        step("Compare your takes", "Watch each take twice, once with the sound off and once without looking. Note five things. Where did you breathe or pause, and did the pauses mean something? Where were your eyes, on Olivia or somewhere else? Did volume and pace build, stay flat, or fall away? Did “But you should pity me” land as a demand or a slip? Most important: which take makes Olivia’s reply, “You might do much,” make the most sense? Keep the take where you believed yourself, and write one sentence about what changed between the two.")
      ],
      sources: [source("Folger Shakespeare Library · Twelfth Night, Act 1, scene 5", "https://www.folger.edu/explore/shakespeares-works/twelfth-night/read/1/5/")]
    },
    {
      id: "survivor", title: "Apply for Survivor", category: "Explore",
      description: "Check the official requirements, choose your story, and prepare an audition video. Requirements verified December 3, 2026.",
      steps: [
        step("Start today · 20 minutes", "Open the official casting site, cbssurvivorcasting.com, and read its How to Apply, Eligibility, Video Tips, FAQ, and Open Calls pages, all linked below. Check whether the Apply button is live for your country, and screenshot what you find with today’s date, because cycles change. Then spend ten minutes listing story candidates using the step called “Tell a story casting can picture.”"),
        step("Check the current casting call", "Verified December 3, 2026, from the eligibility sheet CBS published with its September 2026 Survivor casting call. Contestants must be U.S. or Canadian citizens. Americans must be 18 or older when they apply, with a higher minimum in a few places, including Alabama (19), Washington, D.C. (21), Mississippi (21), and Nebraska (19). Check the sheet for your state. Canadians must be 18, or 19 in several provinces and territories. You must be in excellent physical and mental health and authorize a background check. Semi-finalists need a valid U.S. or Canadian passport, must return a medical history form, and take physical and psychological exams in Los Angeles or remotely. Employees of CBS and the production companies, their families, and past contestants and their families are not eligible. Contestants can’t run for public office until their episodes have aired. The sheet describes about seven weeks living at a remote location."),
        step("What the online form asks for", "Verified December 3, 2026, from the official casting site. The application has to be completed in one sitting, and refreshing your browser loses your progress. Have a photo of yourself and your video saved on your computer before you start. The photo must be under 5 MB, as PNG, JPEG, JPG, or GIF. The video must be under 50 MB, as MP4, MOV, MPG, MPEG, AVI, WMV, 3GP, or MKV. By submitting, you consent to Paramount’s Production Privacy Policy. The site’s video tips ask you to shoot during the day in a well-lit room with light in front of you. Don’t stand in front of a bright window or with the sun behind you. Pick a quiet spot out of the wind, speak loudly and clearly, and shoot horizontally, not vertically."),
        step("Still open: confirm before you film", "As of December 3, 2026, I could not confirm these from the official site, so leave them open until you read them yourself. Is an application cycle open right now, and which season is it for? What’s the deadline? Is there a maximum video length? What are the written questions? They load separately for each season and country. Are any open calls scheduled near Utah? One CBS open call in Philadelphia on October 22, 2026, has already passed. Ignore deadlines from fan sites and news roundups. Only the casting site counts."),
        step("Tell a story casting can picture", "My suggestion, not an official requirement. List five moments when you made a hard call under pressure, earned someone’s trust, or lost it. For each one, check three things. Only you could tell it. There’s a real decision in the middle. It hints at how you’d play: socially, strategically, or physically. Pick the one with the most specific image, the kind of detail someone could picture with their eyes closed. Tell it in four beats: the situation in one sentence, the choice you faced, what you did, and what it cost or won you. Finish with one line connecting it to the game, such as “That’s exactly how I’d handle a blindside.”"),
        step("Outline your audition video", "Also my suggestion. Plan about two minutes, then trim to whatever limit the official site gives. 0:00–0:10: your name, where you live, and one line that sums you up. 0:10–0:50: your story from the previous step. 0:50–1:20: how you’d play, meaning your strategy in a sentence and the kind of people you’d want around you. 1:20–1:45: show your life, ideally outside with Heber Valley behind you, doing something you actually do. 1:45–end: why now, and a closing line you’d want them to remember. Talk to the camera like a person, not a résumé. Energy matters more than polish."),
        step("Prepare a submission copy", "Check your video’s file size before you open the form. High-resolution phone video can blow past 50 MB in well under a minute, so record at a lower resolution or export a compressed copy, then watch the whole file once more. Choose a recent, well-lit photo of your face under 5 MB. Because the form must be done in one sitting, draft your answers in a document first and paste them in. Save the confirmation page or a screenshot of it with the date. Keep your original video too, in case a future cycle asks you to apply again.")
      ],
      sources: [source("Survivor casting · Official site", "https://www.cbssurvivorcasting.com/home"), source("Survivor casting · How to apply", "https://www.cbssurvivorcasting.com/howtoapply"), source("Survivor casting · Eligibility requirements", "https://www.cbssurvivorcasting.com/eligibility"), source("Survivor casting · Video tips", "https://www.cbssurvivorcasting.com/videotips"), source("Survivor casting · FAQ", "https://www.cbssurvivorcasting.com/faq"), source("Survivor casting · Open calls", "https://www.cbssurvivorcasting.com/opencalls"), source("CBS · Survivor eligibility requirements (PDF, Sept. 2026 casting call)", "https://assets1.cbsnewsstatic.com/hub/cms/prod_cms_alt/file/2026/09/23/369771e7-303b-4e2d-842a-2fbf3daf1729/survivor_eligibility_requirements.pdf"), source("CBS · Casting directory", "https://www.cbs.com/casting/"), source("Paramount · Production Privacy Policy", "https://privacy.paramount.com/production-policy")]
    },
    {
      id: "speaking", title: "Record yourself talking", category: "Create",
      description: "A repeatable ten-minute phone exercise for speaking clearly in your own voice.",
      steps: [
        step("Start today · the 10-minute loop", "Do this once today, then repeat it whenever you like. 0:00–1:00: set up your phone. 1:00–2:00: pick a prompt and write your point. 2:00–3:30: record take 1. 3:30–6:00: listen and score it. 6:00–7:30: record take 2. 7:30–10:00: compare the two and note one thing for next time. This isn’t acting. There’s no character and no script. You’re practicing saying what you actually think so another person understands it."),
        step("Set up your phone", "On iPhone, open Voice Memos (it’s in the Utilities folder), tap Record, and tap Stop when you’re done. On a Pixel, use the Recorder app. If you want to see your face as well, use the front camera in video mode instead. Turn on Do Not Disturb, sit in a quiet room, and hold the phone or prop it about an arm’s length away. Rename each file with the take number, the prompt, and the date. On iPhone 12 or later, Voice Memos can show a transcript: open the recording, tap More, then View Transcript. Reading it makes filler words easy to spot."),
        step("Pick a moment you remember", "Choose one of three prompts and rotate them on different days. Prompt 1, explain: teach something you know well to someone who doesn’t, such as how to pick a first hike near Heber. Prompt 2, a story: “a decision that surprised me,” covering the situation, the choice, and the outcome. Prompt 3, an opinion: one thing you believe that a friend might not, and why. Before recording, finish this sentence on paper: “The one thing I want my listener to remember is…” Add three cue words underneath and set the note where you can see it."),
        step("Record one uninterrupted minute", "Talk for 60 to 90 seconds to one specific person you picture across from you. Get to your point within the first 15 seconds or so. If you stumble, keep going, since recovering is part of the skill. Don’t read your note aloud. Glance at the cue words only when you lose your thread."),
        step("Score the take", "Listen once, all the way through, and score three things from 1 to 3. Clarity: count filler words such as “um,” “like,” and “you know,” plus the times you restarted a sentence. Could a stranger follow every sentence? Pace: mark the spots where words blurred because you rushed and where you dragged. Did you pause before your most important line? Point landed: without looking at your note, write down in one sentence what the speaker’s point was, then compare it with the sentence you wrote beforehand. A clear match scores 3, close scores 2, and different scores 1. Also note how many seconds passed before the point first appeared."),
        step("Record a second take", "Same prompt, and change only one or two things your scores pointed to. Common fixes: say your point in the very first sentence, add one full pause before your key line, or cut the tangent that pulled you off course. Keep it in your own words, not memorized lines."),
        step("Compare the two takes", "Play take 1 and take 2 back to back and score take 2 the same way. Then listen to just the first 15 seconds of each. Which one tells you sooner what you’re talking about? Write one line in a running note: the date, the prompt, both sets of scores, one thing that improved, and one thing to try next time. After a week, play your first recording next to your latest one.")
      ],
      sources: [source("Apple Support · Make a recording in Voice Memos", "https://support.apple.com/guide/iphone/make-a-recording-iph4d2a39a3b/ios"), source("Apple Support · View a Voice Memos transcription", "https://support.apple.com/guide/iphone/view-a-transcription-iph00953a982/ios"), source("Google · Use the Recorder app on Pixel", "https://support.google.com/pixelphone/answer/9516618"), source("Toastmasters · Write and deliver a speech", "https://www.toastmasters.org/resources/public-speaking-tips/How-to-Write-and-Deliver-a-Speech")]
    },
    {
      id: "bots", title: "Create X bots", category: "Create",
      description: "Build a weekly piano-practice bot, starting with a draft you can test offline.",
      research: {
        "title": "Build a weekly X bot that survives a failed post",
        "lead": "A piano exercise every Monday is a small enough project to test all the hard parts: content quality, authorization, cost and an uncertain publish result. Start with a local queue and enable the timer only after a single live post has a receipt.",
        "sections": [
          {
            "title": "What does a weekly bot actually cost?",
            "columns": [
              "52-week schedule",
              "Published write rate",
              "Write cost per year"
            ],
            "rows": [
              [
                "Text-only exercises",
                "$0.015 per create request",
                "$0.78"
              ],
              [
                "Every exercise includes a URL",
                "$0.200 per create request",
                "$10.40"
              ],
              [
                "One linked exercise per four weeks",
                "39 plain and 13 linked",
                "$3.19 rounded"
              ]
            ],
            "paragraphs": [
              "These are December 2026 API write charges alone. Reads, hosting and taxes are separate. Design each exercise to work in the post itself. A link is worthwhile when a score or audio example changes what the reader can practice. Use the console to check credits and control automatic recharge."
            ],
            "refs": [
              [
                "X · published prices and credits",
                "https://docs.x.com/x-api/getting-started/pricing"
              ]
            ]
          },
          {
            "title": "Send one draft from your own queue",
            "paragraphs": [
              "Give the draft an ID, an approved state, text, and a due time. Generate Monday at 9 a.m. in America/Denver for each date so the local hour stays fixed through daylight-saving transitions. Preview it as plain text. A future scheduled row and an already published row must both be skipped.",
              "X supports user access tokens through OAuth 1.0a or OAuth 2.0 PKCE. Authorize the bot account and keep tokens in the server process. The write endpoint acts as the authorized user. Save the successful response’s data.id alongside your draft ID."
            ],
            "code": "POST /2/tweets\n{\"text\":\"Play C–E–G, then C–E♭–G. Keep C and G ringing. Which chord would you use to end a lullaby?\"}\n\nLocal record after success\npiano-001  |  published  |  returned post ID",
            "refs": [
              [
                "X · authentication and first post",
                "https://docs.x.com/x-api/posts/manage-tweets/quickstart"
              ],
              [
                "X · Create Post request and response",
                "https://docs.x.com/x-api/posts/create-post"
              ]
            ]
          },
          {
            "title": "Decide what to do before a failure occurs",
            "columns": [
              "What the worker observes",
              "What happens next"
            ],
            "rows": [
              [
                "Two timer events",
                "Atomically claim one approved row. Only the worker that changes its state to sending may call X."
              ],
              [
                "201 with returned ID",
                "Store the ID and mark published. Later runs skip that draft."
              ],
              [
                "429",
                "Wait until the reset time in x-rate-limit-reset. Preserve the draft."
              ],
              [
                "401 or 403",
                "Pause publication and inspect authorization, permissions and the error details."
              ],
              [
                "Timeout after sending",
                "Mark the outcome unknown. Check the account and reconcile the post ID before another send."
              ]
            ],
            "paragraphs": [
              "The subtle failure is a successful public post followed by a crash before the local save. A unique local ID protects against two workers selecting the same row. It cannot tell you whether X received that last request. Simulate this case in your dry run and make sure the draft goes to review."
            ],
            "refs": [
              [
                "X · rate limit headers",
                "https://docs.x.com/x-api/fundamentals/rate-limits"
              ]
            ]
          },
          {
            "title": "Release test for the first two Mondays",
            "paragraphs": [
              "Prepare one approved due draft, one future draft, and one published draft. Run the scheduler twice. Expect one intended send, no change to the future row, and zero duplicates. Then turn off the timer and manually test a single live post. Verify that its returned ID opens the exercise on the intended account.",
              "Connect the automated account to its human operator with X’s account label. Original scheduled posts meet the project’s purpose. X bars unsolicited automated replies triggered by keyword searches and unsolicited bulk direct messages."
            ],
            "refs": [
              [
                "X · automated account labels",
                "https://help.x.com/en/using-x/automated-account-labels"
              ],
              [
                "X · automation rules",
                "https://help.x.com/en/rules-and-policies/x-automation"
              ]
            ]
          }
        ]
      },
      steps: [
        step("Write three posts worth following", "Give the account one job. Every Monday it shares a keyboard exercise someone can finish in five minutes. Try this first post: “Play C, E, and G together. Lower E to E-flat and play again. Which chord would you use to end a lullaby?” Draft two more before touching the API."),
        step("Make a queue you can inspect", "Give each draft an ID, the text, a scheduled time with its time zone, and a status. For example, piano-001 is due Monday at 9 a.m. Mountain time and starts as approved. In a dry run, print the one approved post whose time has arrived. A future draft should stay in the queue."),
        step("Connect the account", "Use X’s developer console to check current posting access and pricing. Set up a user-authorized app with write access for the bot account. Keep credentials in the publishing process’s environment. Use X’s automated-account settings to identify the bot and its human operator."),
        step("Publish one original post", "The Create Post endpoint takes a text field at POST /2/tweets. Record the returned post ID alongside the draft, then mark it published. On a timeout after sending, pause the draft and check the account before retrying. This prevents an uncertain response from becoming a duplicate post."),
        step("Test the second Monday", "Run your scheduler twice against a test queue with one due draft and one future draft. Only the due draft should be selected once. Keep the first version limited to original scheduled posts and review X’s automation rules before adding any interactions.")
      ],
      sources: [
        source("X · Create Post request and response", "https://docs.x.com/x-api/posts/create-post"),
        source("X · automation rules", "https://help.x.com/en/rules-and-policies/x-automation")
      ]
    },
    {
      id: "modeling", title: "Try modeling", category: "Explore",
      description: "Shoot a first set of digitals at home and prepare a Utah-area submission.",
      research: {
        "title": "Prepare two Utah-area submissions in one shoot",
        "lead": "The first question is whether an agency wants to see more of you. Wilhelmina Rocky Mountains asks for natural images. Salt Lake City’s MTM Talent also wants a movement test. A daylight session with a phone can produce the materials for both.",
        "sections": [
          {
            "title": "Choose the kind of audition you want",
            "columns": [
              "Agency",
              "Evidence it requests",
              "What to do"
            ],
            "rows": [
              [
                "Wilhelmina Rocky Mountains",
                "Unedited color images, minimal makeup, no filters. Accepts Utah applicants and sees people by appointment.",
                "Use the Join form and its sample images. A professional portfolio is unnecessary at submission."
              ],
              [
                "MTM Talent · Salt Lake City",
                "Headshot, profile, waist-up and full-length photo fields. Intro video with five or more poses and a runway walk.",
                "Use the modeling instructions. The one-minute monologue on the same form is the actor track."
              ]
            ],
            "refs": [
              [
                "Wilhelmina · official submission instructions",
                "https://www.wilhelminarockymountains.com/join"
              ],
              [
                "MTM · application and video requirements",
                "https://www.mtmtalentagency.com/submission"
              ]
            ]
          },
          {
            "title": "Make four frames an agent can compare",
            "paragraphs": [
              "Stand a few feet from a plain wall in indirect window light. Mark your spot and keep the light and clothes consistent. Have a helper step back for the full-length frame and hold the phone level so the perspective stays natural. Leave room around your head and shoes.",
              "Start with a straight-on headshot, then turn your whole body for a true profile. Add waist-up and full-length views. Review the eyes at full size. Retake any frame where shadows hide your face. Keep the originals in a dated folder so you can match each file to the agency’s requested view."
            ],
            "refs": [
              [
                "MTM · photo fields",
                "https://www.mtmtalentagency.com/submission"
              ],
              [
                "Wilhelmina · natural image examples",
                "https://www.wilhelminarockymountains.com/join"
              ]
            ]
          },
          {
            "title": "Rehearse the MTM video before posting it",
            "paragraphs": [
              "My suggested sequence is a brief introduction, a square-on pose, a three-quarter turn, a profile, a weight shift, and a relaxed front pose. Hold each position long enough to read, then walk, turn, and return with your feet inside the frame. The five poses and walk are agency requirements. The sequence is a rehearsal aid.",
              "Watch once with sound muted. Can you distinguish all five positions and see the turn? Listen once for an intelligible introduction. MTM specifies a public YouTube or Vimeo link. Choose a neutral background and details you are comfortable making public. Check the video in a signed-out browser."
            ],
            "refs": [
              [
                "MTM · host and visibility instructions",
                "https://www.mtmtalentagency.com/submission"
              ]
            ]
          },
          {
            "title": "Work out whether a booking pays enough",
            "paragraphs": [
              "Ask for the session fee, commission, travel, fitting time, intended image use, territory, duration, exclusivity and renewal fee. A shoot and a six-month exclusive ad campaign can consume the same afternoon while limiting your next jobs very differently.",
              "Illustration only. A $300 fee less an assumed 20% commission and $35 travel leaves $205 before tax. Five hours door to door from Heber gives $41 per hour. With a three-hour unpaid fitting it drops to about $25.63. Use the actual contract terms before accepting.",
              "If an offer requires paying a particular photographer to secure work, verify it independently through the agency’s published contact. The FTC identifies mandatory photographers, up-front payments and guaranteed jobs as scam indicators."
            ],
            "refs": [
              [
                "FTC · evaluating modeling offers",
                "https://consumer.ftc.gov/articles/modeling-scams"
              ]
            ]
          }
        ]
      },
      steps: [
        step("Start with a real submission form", "Open Wilhelmina Rocky Mountains’ Join page, which accepts applicants from Utah. Write down the photos, measurements, and contact details requested in the current form. Use that list as your shot list before spending money on a portfolio."),
        step("Shoot a simple set of digitals", "Stand a few feet from a plain wall facing indirect window light. Ask someone to hold your phone level. Take a straight-on headshot, a profile, and a full-length frame with shoes visible. Wear simple clothes that show your outline. Use the agency’s requested framing for the final set."),
        step("Choose images that look like you", "Zoom in and check the eyes for sharp focus. Look for even light across your face and a straight horizon. Keep the original files. Wilhelmina Rocky Mountains says it excludes submissions using photo filters. Retake a poorly lit frame while the setup is still in place."),
        step("Prepare a submission you can track", "Enter current measurements in the units requested and review the files at upload size. Record the agency, application URL, submission date, and any stated response window. If someone approaches you separately, use the contact information on the agency’s own site to verify the invitation."),
        step("Read a representation offer", "Ask for the commission, contract term, exclusivity, and any expenses in writing. The FTC flags guaranteed work and demands for up-front payment to secure a job. Take the agreement home to review before deciding whether the work and travel from Heber make financial sense.")
      ],
      sources: [
        source("Wilhelmina Rocky Mountains · application and photo instructions", "https://www.wilhelminarockymountains.com/join"),
        source("FTC · recognizing modeling scams", "https://consumer.ftc.gov/articles/modeling-scams")
      ]
    },
    {
      id: "auto", title: "Find car insurance", category: "Life admin",
      description: "Price three coverage options for your paid-off 2012 Camry in Heber.",
      research: {
        "title": "The first policy I’d price for your Camry",
        "lead": "For a paid-off 2012 Camry and a low-premium goal, start with Utah-required coverage, retain the same uninsured and underinsured motorist selections across quotes, and price comprehensive separately. I’d compare the price of increasing liability limits before buying collision. The Camry’s value limits what collision can pay. It places no ceiling on the damage you can cause to someone else.",
        "sections": [
          {
            "title": "Ask for three versions of the same quote",
            "columns": [
              "Version",
              "Hold constant",
              "Question it answers"
            ],
            "rows": [
              [
                "A · cheapest baseline",
                "Utah minimum split liability 30/65/25, required PIP, identical UM/UIM terms. Omit collision and comprehensive.",
                "How much does it cost to keep driving if you can replace the Camry yourself?"
              ],
              [
                "B · more liability",
                "Requote A at 100/300/100. Keep vehicle damage coverage and all discounts identical.",
                "What does it cost to lift the injury ceiling from $30,000 to $100,000 per injured person?"
              ],
              [
                "C · protect the car",
                "On your preferred liability version, price comprehensive alone, then add collision. Request $500 and $1,000 deductible options if offered.",
                "Which dollars buy theft, hail and other comprehensive protection, and which buy crash protection?"
              ]
            ],
            "paragraphs": [
              "Split limits are thousands of dollars for bodily injury per person, bodily injury per accident, and property damage per accident. Utah PIP includes at least $3,000 per person for covered medical expenses. Keep the quote declarations side by side so a change in injury coverage never gets mistaken for a collision discount."
            ],
            "refs": [
              [
                "Utah liability limits",
                "https://insurance.utah.gov/consumers/auto/third-party-auto-claim/"
              ],
              [
                "Utah PIP statute",
                "https://le.utah.gov/xcode/Title31A/Chapter22/C31A-22-S307_2023050320230503.pdf"
              ],
              [
                "Utah coverage and shopping guide",
                "https://insurance.utah.gov/consumers/auto/10-things-auto-insurance/"
              ]
            ]
          },
          {
            "title": "Where to get comparable prices in Heber",
            "paragraphs": [
              "Start with the agent at 906 South Main Street, Heber City, 435‑654‑0353, listed in Bear River Mutual’s directory. Ask which insurers the office actually quoted. Get a separate direct Utah quote from Progressive. For a third price, use your current insurer if it is distinct, or ask the agent for another named carrier.",
              "Use the same effective date, annual mileage, drivers, garaging ZIP, and payment schedule. Ask for the six-month or annual total including installment fees, the price without a driving-monitoring program, and any discount that expires after the first term. A quote conditioned on buying renters insurance needs the renters premium included in the comparison."
            ],
            "refs": [
              [
                "Bear River Mutual · agent directory",
                "https://www.bearrivermutual.com/find-an-agent/"
              ],
              [
                "Progressive · Utah quote and discounts",
                "https://www.progressive.com/auto/state/utah-car-insurance/"
              ],
              [
                "Utah Insurance Department · shopping guidance",
                "https://insurance.utah.gov/consumers/shopping-for-insurance/"
              ]
            ]
          },
          {
            "title": "Put a dollar value on the deductible decision",
            "paragraphs": [
              "Get a value estimate for your actual trim, mileage and condition, then check nearby listings for a realistic replacement budget. Kelley Blue Book has separate entries for the LE, SE and hybrid. An insurer’s actual cash value determination and the cash you need to buy another car can differ.",
              "Illustration only. Suppose the Camry has a pre-loss value of $7,000. A covered total collision loss with a $1,000 deductible would yield roughly $6,000 before other adjustments. If collision adds $32 a month, you are paying $384 a year to transfer that risk, plus protection against smaller covered crashes above the deductible. A $900 repair would yield no payment under this example.",
              "Suppose moving from a $500 to a $1,000 deductible saves $8 a month. It takes about 63 claim-free months to bank the extra $500 at that rate. A covered claim in the first year could leave you paying $500 more after saving just $96. Run this calculation on the actual price difference."
            ],
            "refs": [
              [
                "Kelley Blue Book · 2012 Camry trims and valuation",
                "https://www.kbb.com/toyota/camry/2012/"
              ],
              [
                "Utah Insurance Department · premium factors",
                "https://insurance.utah.gov/consumers/auto/why-is-auto-premium-increasing/"
              ]
            ]
          },
          {
            "title": "The answer changes with your replacement fund",
            "paragraphs": [
              "If you could buy another reliable car tomorrow, favor the lowest all-in quote at your chosen liability limits and decide whether the comprehensive-only increment is worthwhile. If replacing this car would threaten your ability to get to work, compare collision against the cash shortfall you would face immediately after a crash.",
              "For each quote, write down the total due over the full term, each deductible, the legal company name and the coverage start time. Divide total cost by covered months. A $290 six-month quote plus $48 in fees costs $56.33 a month, slightly more than $330 paid in full at $55 a month. These figures illustrate the math. A personal carrier winner requires actual offers."
            ]
          }
        ]
      },
      steps: [
        step("Start with the lowest-premium comparison", "Ask three licensed insurers or agents to quote your Camry without optional collision or comprehensive. Tell each one the same garaging ZIP, annual mileage, drivers, vehicle use, and effective date. Ownership gives you room to compare optional coverage without a lender setting the deductible."),
        step("Use the same protection on each quote", "Utah’s published minimum split liability limits are $30,000 for injury to one person, $65,000 for injuries per accident, and $25,000 for property damage. Ask each agent to show personal injury protection and uninsured and underinsured motorist selections explicitly. Then ask what increasing liability to 100/300/100 would add. You could owe damages above your limits."),
        step("Decide how much of the Camry you can replace", "Request two more prices with the same liability limits. Add comprehensive alone if offered, then add both comprehensive and collision. Comprehensive can cover losses such as theft or hail. Collision can cover crash damage to your car, including an at-fault crash. Record the deductible for each and estimate what replacing a comparable Camry would cost you."),
        step("Compare the amount you actually pay", "Write one row per quote with term length, total premium including fees, amount due today, limits, and deductibles. For illustration, $330 for six months averages $55 a month. A $290 six-month premium with $48 in installment fees averages about $56.33. Confirm which discounts are already included."),
        step("Make the cost-first choice", "If you can cover a total loss yourself, start with the cheapest matching quote that omits collision and comprehensive. If losing the car would interrupt work or leave you without transportation, weigh the quoted savings against that risk. A carrier ranking requires actual quotes for your driving profile.")
      ],
      sources: [
        source("Utah Insurance Department · liability limits and personal injury protection", "https://insurance.utah.gov/consumers/auto/third-party-auto-claim/")
      ]
    },
    {
      id: "health", title: "Find health insurance", category: "Life admin",
      description: "Compare Marketplace plans in Heber and check the Utah Medicaid route.",
      research: {
        "title": "Narrow the 2027 Wasatch County plan search",
        "lead": "Start on HealthCare.gov with Select Health and University of Utah Health Plans. Utah lists Select Health statewide and the university insurer in Wasatch County. Molina is listed in Wasatch for off-exchange individual coverage only. If you qualify for Marketplace savings, make the exchange price your first comparison.",
        "sections": [
          {
            "title": "Three real plan designs with very different bills",
            "intro": "These are individual, base-plan figures from the university insurer’s 2027 Healthy Premier benefit grid. Its service-area page includes Wasatch County. Confirm the specific plan and any income-based variant returned for your address.",
            "columns": [
              "Healthy Premier plan",
              "Medical / drug deductible",
              "Annual individual out-of-pocket maximum"
            ],
            "rows": [
              [
                "Bronze $0 Medical Deductible",
                "$0 / $5,000",
                "$10,500"
              ],
              [
                "Silver Copay Office Visits",
                "$5,000 / $1,000",
                "$9,000"
              ],
              [
                "Silver Standard",
                "$6,400 / included in medical",
                "$10,300"
              ]
            ],
            "paragraphs": [
              "The Bronze label hides an important feature here. Even with a zero medical deductible, its separate drug deductible can matter more than the medical figure if you fill an expensive prescription. Look up your specific drug, dose, tier, pharmacy, prior authorization and deductible treatment in each finalist."
            ],
            "refs": [
              [
                "Insurer’s 2027 benefit grid · plans 6, 8 and 14",
                "https://doc.uhealthplan.utah.edu/individual/2027/benefit-highlight-grid-english.pdf"
              ],
              [
                "2027 networks and service areas",
                "https://uhealthplan.utah.edu/2027-individual-plans"
              ],
              [
                "Utah’s 2027 carrier-by-county list",
                "https://insurance.utah.gov/consumers/health-insurance/health-reform/"
              ]
            ]
          },
          {
            "title": "How much extra could the lower maximum be worth?",
            "paragraphs": [
              "In a full year when you reach both plans’ in-network maximums, Silver Copay’s $9,000 ceiling saves $1,500 in cost sharing versus the Bronze plan above. Divide $1,500 by 12. At a net Silver premium less than $125 a month above Bronze, Silver costs less overall in that particular high-use scenario. At a $125 difference the two totals tie.",
              "For a low-use year, take the difference in net premiums for all twelve months and compare it with your expected savings on visits and medication. A $60 monthly premium difference is $720 before you use any care. Exclude out-of-network or uncovered care from the maximum calculation and budget separately for it."
            ],
            "refs": [
              [
                "HealthCare.gov · what goes into total cost",
                "https://www.healthcare.gov/choose-a-plan/your-total-costs/"
              ],
              [
                "Benefit grid used in the calculation",
                "https://doc.uhealthplan.utah.edu/individual/2027/benefit-highlight-grid-english.pdf"
              ]
            ]
          },
          {
            "title": "Check the two things that can reverse the ranking",
            "paragraphs": [
              "First, look at the eligibility notice. If it awards cost-sharing reductions, compare the actual Silver variant offered to you. Its deductible and maximum can be lower than the base-plan figures above. The usual income-based cost-sharing reductions require enrollment in a Marketplace Silver plan.",
              "Second, check the network for the particular plan. If you expect to use a Heber clinician, confirm their practice location, the local hospital facility, and the laboratory separately. Ask the office for the exact billing name and ask the insurer whether that provider and location participate in your plan ID for 2027. Save the response date. A county service area establishes where you may buy a policy. It says little about a specific appointment."
            ],
            "refs": [
              [
                "Marketplace cost-sharing reductions",
                "https://www.healthcare.gov/lower-costs/save-on-out-of-pocket-costs/"
              ],
              [
                "University plan-specific coverage documents",
                "https://uhealthplan.utah.edu/individual/documentation"
              ]
            ]
          },
          {
            "title": "Where to act this month",
            "paragraphs": [
              "HealthCare.gov lists December 15, 2026 for selection of a 2027 plan starting January 1, followed by payment of the first premium. Preview with your address, expected 2027 household income, and any employer offer. Only the application can establish your savings. Utah’s Insurance Department directs residents to Take Care Utah or 211 for enrollment assistance.",
              "If income has dropped, use Utah Medicaid’s application route to check eligibility as well. Save the coverage start date and plan ID before scheduling a visit under the new policy."
            ],
            "refs": [
              [
                "Preview local plans",
                "https://www.healthcare.gov/see-plans/"
              ],
              [
                "Federal enrollment dates",
                "https://www.healthcare.gov/quick-guide/dates-and-deadlines/"
              ],
              [
                "Utah assister directory and 211 referral",
                "https://insurance.utah.gov/consumers/health-insurance/health-reform/"
              ],
              [
                "Utah Medicaid application",
                "https://medicaid.utah.gov/apply-medicaid/"
              ]
            ]
          }
        ]
      },
      steps: [
        step("Preview coverage for your address", "Enter your home ZIP in HealthCare.gov’s plan preview, select the correct county and coverage year, and use your expected household income for that year. Keep the two plans you would actually consider. If you have an offer of coverage through work, include it when checking Marketplace savings."),
        step("Check the Medicaid route", "Utah Medicaid lists online, paper, and other application options. Use its application page if your household circumstances suggest you might qualify. The agency determines eligibility. For Marketplace coverage, confirm your enrollment window and effective date before relying on a plan."),
        step("Follow one real visit through each plan", "Pick a clinician or clinic you would use near Heber. Look up the exact plan and network, then confirm with the clinic’s billing office. Check one prescription by drug, dose, and pharmacy. Read the Summary of Benefits and Coverage to see whether a visit has a fixed copay or is subject to the deductible."),
        step("Put two kinds of year on paper", "For routine care, add twelve net monthly premiums to expected visits and prescriptions. For example, $90 a month plus four $35 visits totals $1,220 for a full year if those copays apply before the deductible. For a high-use year, add twelve net premiums to the in-network out-of-pocket maximum. Keep uncovered services and out-of-network costs separate."),
        step("Choose between your finalists", "Write a sentence for each plan naming its annual premium, your clinic’s network status, and the largest covered in-network bill you could absorb. A lower premium can be a good fit if the plan covers the care you expect and its deductible is manageable. Save the plan ID and benefit summary with your comparison.")
      ],
      sources: [
        source("HealthCare.gov · preview plans and prices", "https://www.healthcare.gov/see-plans/"),
        source("HealthCare.gov · total yearly costs", "https://www.healthcare.gov/choose-a-plan/your-total-costs/"),
        source("Utah Medicaid · apply for coverage", "https://medicaid.utah.gov/apply-medicaid/")
      ]
    },
    {
      id: "snap", title: "Explore food assistance", category: "Life admin",
      description: "File through Utah myCase, prepare for the interview, and track your decision.",
      research: {
        "title": "Get groceries now and preserve your SNAP filing date",
        "lead": "In Heber, pantry access and a Utah SNAP application can happen in parallel. The pantry offers groceries and help with benefits paperwork. Filing with the state starts the clock on the application.",
        "sections": [
          {
            "title": "Which route helps when?",
            "columns": [
              "Need",
              "Where to go",
              "What to expect"
            ],
            "rows": [
              [
                "Groceries this week",
                "Heber Valley Food Pantry · 55 E Center Street",
                "Posted hours Monday–Friday, 11 a.m.–4 p.m. Two grocery visits per month. Bring proof of Summit or Wasatch County residency each visit. Check holiday hours."
              ],
              [
                "Very little money available",
                "Utah DWS expedited screen",
                "Eligible households can receive SNAP within seven calendar days. Report cash, expected monthly income, housing costs and utilities."
              ],
              [
                "Ongoing groceries",
                "Utah myCase",
                "Standard processing generally takes up to 30 days. Save the filing date, complete the interview, and track document requests."
              ]
            ],
            "refs": [
              [
                "Heber pantry · hours, visits and SNAP help",
                "https://ccofpc.org/food-pantry/"
              ],
              [
                "Utah · apply and manage your case",
                "https://jobs.utah.gov/eligibility/"
              ],
              [
                "DWS · processing timeline",
                "https://jobs.utah.gov/forms/61APP.pdf#page=17"
              ]
            ]
          },
          {
            "title": "Read the income screen correctly",
            "intro": "Ordinary federal monthly tests in the contiguous states, October 2026 through September 2027. DWS applies household-specific rules and exceptions.",
            "columns": [
              "Household size",
              "Gross monthly limit",
              "Net monthly limit"
            ],
            "rows": [
              [
                "1",
                "$1,729",
                "$1,330"
              ],
              [
                "2",
                "$2,345",
                "$1,804"
              ],
              [
                "3",
                "$2,960",
                "$2,277"
              ]
            ],
            "paragraphs": [
              "Net here means income after SNAP deductions. A pay stub’s take-home amount uses different rules. Utah’s standard deduction for one to three people is $217 for this fiscal year. Utility allowances depend on what you pay. Bring your bills so the worker can determine which allowance applies.",
              "Explain who lives with you, your relationships, and who normally purchases and prepares food together. Ask how the rules apply if a household member is elderly or disabled. Gross income alone cannot establish your benefit amount."
            ],
            "refs": [
              [
                "USDA · FY2027 income standards",
                "https://www.fna.usda.gov/snap/allotment/cola"
              ],
              [
                "Utah · October 2026 deduction changes",
                "https://jobs.utah.gov/mycase/documents/40657043/0/SnapPublicNotice/e49778d6-c06b-4b67-bb40-b27b233abb1b"
              ]
            ]
          },
          {
            "title": "How the expedited test can surprise you",
            "paragraphs": [
              "One pathway compares monthly gross income plus available liquid resources with rent or mortgage and utilities. Another applies below $150 in monthly gross income with no more than $100 in liquid resources. Some migrant or seasonal farmworker households have a separate pathway.",
              "Example only. A household expecting $600 income with $40 available and $850 in rent and utilities has $640 on the income-and-resources side. Because $640 falls below $850, it makes sense to request expedited screening even though the income exceeds $150. The eligibility worker verifies the figures."
            ],
            "refs": [
              [
                "DWS · expedited criteria",
                "https://jobs.utah.gov/forms/61app.pdf#page=2"
              ],
              [
                "DWS · the actual screening questions",
                "https://jobs.utah.gov/forms/61APP.pdf#page=15"
              ]
            ]
          },
          {
            "title": "What to do once you file",
            "paragraphs": [
              "Utah accepts an initial filing with your name, address and signature. You can submit that before all supporting documents are in hand. If your hours fluctuate, list your gross pay and pay dates, then flag any recent reduction and explain what you expect this month.",
              "DWS encourages you to complete the interview within seven days. Call 866‑435‑7414 or 801‑526‑0950 on a weekday, 8 a.m.–5 p.m. Record each requested document, its deadline and upload confirmation. Compare the household and income on the decision notice against your records and use its appeal instructions if needed."
            ],
            "refs": [
              [
                "Utah · initial filing requirements",
                "https://jobs.utah.gov/customereducation/services/foodstamps/"
              ],
              [
                "DWS · interview instructions",
                "https://jobs.utah.gov/forms/61APP.pdf#page=17"
              ]
            ]
          }
        ]
      },
      steps: [
        step("Start your Utah application", "Open Utah Workforce Services’ benefits page and choose Apply Now for SNAP. Utah accepts an initial application with your name, address, and signature. You can file before gathering supporting documents. Save the filing date and confirmation, since the date can affect benefits if approved."),
        step("Ask about faster help if food is running short", "Utah says eligible households can receive expedited service within seven days. Describe the income, cash available, and housing costs requested on the application so the specialist can screen you. If you need food today, the state benefits page links to 211 for local resources."),
        step("Prepare for the interview", "Write down who lives with you, who usually buys and prepares food together, recent income, and rent and utility expenses. Keep pay records and bills handy. If your work hours vary, bring records covering more than one pay period so you can explain the change."),
        step("Respond to the actual document request", "Check myCase for notices and keep your contact information current. For each requested item, note the deadline and when you sent it. If you lack a requested record, call Utah DWS at 866-435-7414 and ask which alternatives it accepts for your case."),
        step("Read the decision letter", "Look for the benefit amount, start date, and next review date. Compare the household and income details against your records. If something looks wrong, use the hearing instructions and deadline in the notice. The state eligibility page links to the appeal process.")
      ],
      sources: [
        source("Utah DWS · apply through myCase and manage benefits", "https://jobs.utah.gov/eligibility/"),
        source("Utah DWS · filing and expedited SNAP service", "https://jobs.utah.gov/customereducation/services/foodstamps/")
      ]
    },
    {
      id: "war", title: "Study war history", category: "Learn",
      description: "Explore why the United States entered World War I through two documents from 1917.",
      research: {
        "title": "Why April 1917? Test three explanations for U.S. entry",
        "lead": "Americans died on the Lusitania in 1915, yet the United States stayed out of World War I for almost two more years. An explanation based on submarine warfare has to account for that delay. A diplomatic pledge, a secret telegram and a Senate dissenter give you a way to test it.",
        "sections": [
          {
            "title": "Four changes that made April different",
            "columns": [
              "Date",
              "What changed",
              "What it helps explain"
            ],
            "rows": [
              [
                "May 1916",
                "Germany accepted the Sussex pledge restricting submarine attacks after U.S. diplomatic pressure.",
                "Diplomacy had changed German conduct, giving Wilson a reason to wait."
              ],
              [
                "February 1, 1917",
                "Germany resumed unrestricted submarine warfare.",
                "The old bargain broke down. Future voyages now faced a different risk."
              ],
              [
                "March 1",
                "U.S. newspapers carried the Zimmermann Telegram.",
                "An alliance proposal known to officials became public evidence."
              ],
              [
                "April 2, 4 and 6",
                "Wilson asked Congress for war. Norris opposed entry in the Senate. The U.S. declared war on Germany on April 6.",
                "A presidential request, congressional disagreement and the legal decision were separate events."
              ]
            ],
            "refs": [
              [
                "State Department · pledge and reversal",
                "https://history.state.gov/milestones/1914-1920/wwi"
              ],
              [
                "National Archives · telegram chronology",
                "https://www.archives.gov/milestone-documents/zimmermann-telegram"
              ],
              [
                "Congressional Record · Senate debate",
                "https://www.govinfo.gov/content/pkg/GPO-CRECB-1917-pt1-v55/pdf/GPO-CRECB-1917-pt1-v55-13.pdf#page=29"
              ]
            ]
          },
          {
            "title": "Read the condition in Germany’s proposal",
            "paragraphs": [
              "Zimmermann expected the new submarine campaign might draw the U.S. into the conflict. He proposed a German–Mexican alliance in that contingency, offering financial support and discussing territory. The message also expressed a desire to keep the U.S. neutral.",
              "Underline the condition in the decoded transcript. The cable establishes what Germany proposed. To argue that Mexico agreed would require independent evidence of a response. Now put yourself in the position of an American reading it in March. Publication could make the risk feel immediate even while the alliance remained hypothetical."
            ],
            "refs": [
              [
                "National Archives · encoded document and transcript",
                "https://www.archives.gov/milestone-documents/zimmermann-telegram"
              ]
            ]
          },
          {
            "title": "Read Wilson alongside an opponent",
            "columns": [
              "Question",
              "Wilson · April 2",
              "Norris · April 4"
            ],
            "rows": [
              [
                "How did neutrality break down?",
                "Submarine attacks made neutral passenger and merchant voyages unsafe.",
                "Trade and lending had already drawn American interests toward the Allies."
              ],
              [
                "Whose interests were at stake?",
                "Wilson appealed to rights at sea and a broader political order.",
                "Norris emphasized lenders and munitions interests while soldiers and their families bore losses."
              ],
              [
                "What does this source establish?",
                "The public case the president chose to make to Congress.",
                "A dissenting senator’s account of incentives and political influence."
              ]
            ],
            "paragraphs": [
              "Norris’s economic argument raises a testable question. Evidence that creditors benefited from intervention establishes an incentive. To show that lenders caused the vote, look for correspondence, lobbying records or testimony connecting that incentive to legislators’ decisions. Apply the same scrutiny to Wilson: a public rationale leaves his private ranking of motives uncertain."
            ],
            "refs": [
              [
                "Wilson · April 2 address",
                "https://www.archives.gov/milestone-documents/address-to-congress-declaration-of-war-against-germany"
              ],
              [
                "Norris · readable Senate speech transcript",
                "https://web.mit.edu/21h.102/www/Norris%2C%20Against%20Entry%20Into%20the%20War.html"
              ]
            ]
          },
          {
            "title": "A provisional conclusion you can challenge",
            "paragraphs": [
              "My reading is that renewed submarine warfare best explains the timing. The pledge had kept a diplomatic option alive. Its reversal weakened that option. Public disclosure of the telegram strengthened the security case, while financial ties help explain why neutrality was contested well before April.",
              "Remove one event at a time. If Britain kept the telegram secret, which parts of Wilson’s case still stand? If Germany maintained the Sussex pledge, how urgent would the conditional alliance proposal sound? Write six sentences answering one counterfactual, then flag the sentence most vulnerable to new evidence.",
              "For a second session, read printed pages 214–216 of the Senate debate. After Norris invoked the dollar sign, another senator challenged the implication for Wilson. Identify where the exchange disputes evidence and where it disputes the fairness of a personal accusation. That distinction disappears when the famous line is quoted alone."
            ],
            "refs": [
              [
                "State Department historian’s account of U.S. entry",
                "https://history.state.gov/milestones/1914-1920/wwi"
              ],
              [
                "Congressional Record · exchange on p. 216",
                "https://www.govinfo.gov/content/pkg/GPO-CRECB-1917-pt1-v55/pdf/GPO-CRECB-1917-pt1-v55-13.pdf#page=31"
              ]
            ]
          }
        ]
      },
      steps: [
        step("Start with one question", "Why did U.S. neutrality become harder to sustain in early 1917? Give yourself twenty minutes with the two National Archives transcripts below. Before reading, write one possible explanation and leave space to revise it."),
        step("Read the Zimmermann Telegram", "Germany instructed its diplomat to propose an alliance with Mexico if the United States joined the war. Find the condition attached to the offer and the territories the message names. Put the proposal in one sentence that preserves the word “if.” How would its meaning change if you left that word out?"),
        step("Build a four-date timeline", "Mark February 1, when Germany resumed unrestricted submarine warfare, March 1, when the telegram appeared widely in the American press, April 2, when Wilson addressed Congress, and April 6, when the United States declared war on Germany. For each date, identify who acted and who could have known about it at the time."),
        step("Read Wilson as a speaker asking for a vote", "In Wilson’s April 2 address, find the passage on merchant shipping. Identify one concrete event he invokes and one judgment he asks listeners to make about it. Compare the public audience for the speech with the intended recipient of the telegram. What could each author assume the reader already knew?"),
        step("Write a six-sentence answer", "Use one sentence for your claim, two for evidence from the documents, and two to explain how that evidence supports your reasoning. End by naming a voice missing from both sources. A letter from a sailor or a congressional opponent could test a different part of your explanation.")
      ],
      sources: [
        source("National Archives · Zimmermann Telegram and decoded transcript", "https://www.archives.gov/milestone-documents/zimmermann-telegram"),
        source("National Archives · Wilson’s April 2 address and transcript", "https://www.archives.gov/milestone-documents/address-to-congress-declaration-of-war-against-germany")
      ]
    },
    {
      "id": "philosophy",
      "title": "The Examined Life",
      "category": "Learn",
      "description": "An interactive philosophy seminar. Enter Socrates’ prison, test a promise with Kant, or design a town with Rawls.",
      "research": {
        "title": "The Examined Life",
        "lead": "Begin with a question you already care about. Each lesson follows an influential argument, puts pressure on it with a case, and points you to a reading. The philosophers are here because their differences teach you something you could miss by reading any one of them alone.",
        "reviewed": "December 4, 2026",
        "sections": [
          {
            "title": "Socrates and Plato · What counts as a good reason?",
            "intro": "In Athens, Euthyphro is prosecuting his own father. He is sure the gods approve. Socrates, himself facing a charge of impiety, would like to know how Euthyphro can tell. Plato sets his dialogue outside a court because an error here could cost someone dearly.",
            "paragraphs": [
              "Euthyphro first gives an example of piety: what he is doing now. But Socrates needs a rule he can use on the next case. Euthyphro eventually proposes that whatever all the gods love is pious. Socrates asks which way the explanation runs. Do the gods love the act because it is pious? Then some feature of the act explains their approval, and we still need to identify it. Does their love make it pious? Then approval itself carries an enormous burden. What would make the gods’ choice wise?",
              "Try moving the question into a newsroom. Two editors call a story important. One means readers clicked on it. The other means readers needed the information to make a decision. Both can point to the same successful story. Find a story the two editors would rank differently. You now have a real disagreement that the word “important” had concealed.",
              "Read Euthyphro 9e–11b. As you read, circle each change from an active verb to a passive one. Plato gets a surprising amount of philosophy out of the difference between loving something and being loved."
            ],
            "refs": [
              [
                "Plato, Euthyphro · the exchange about divine approval",
                "https://classics.mit.edu/Plato/euthyfro.html"
              ]
            ]
          },
          {
            "title": "Aristotle and Confucius · How does someone become good?",
            "intro": "You watch someone embarrass a new coworker. Interrupting could spare them another minute of humiliation. It could also make them the center of a larger scene. What would it take to see the difference in time?",
            "paragraphs": [
              "Aristotle’s ethics begins with a question about a whole life. A musician’s excellence shows in playing. Where might human excellence show? His answer in Book I is in the excellent exercise of our capacities for reason and action over a complete life. Book II explains why knowing a definition of courage gets you only so far. Fear can be excessive, deficient, or fitting. A firefighter and a bystander at the same fire have different reasons to enter. Finding the mean requires judgment about these people, this danger, this moment.",
              "Confucius gives social forms a larger role. In Analects 2.3 he compares two ways to govern. Penalties can teach people to avoid getting caught. An exemplary leader and shared rites can cultivate a sense of shame that guides conduct even when enforcement disappears. In 3.3 he asks what rites can accomplish in someone who lacks humaneness. A perfect bow can still be hollow. The interesting question is how a form can educate the feeling that makes it sincere.",
              "Return to the coworker. Aristotle would have you examine what a courageous, perceptive intervention requires. A Confucian question is what the senior people at that table have taught everyone to laugh at. Try changing one fact: the person doing the mocking is your closest friend. Explain whether that changes what you owe them or simply makes it harder to act."
            ],
            "refs": [
              [
                "Aristotle, Nicomachean Ethics I.7 · flourishing",
                "https://classics.mit.edu/Aristotle/nicomachaen.1.i.html"
              ],
              [
                "Aristotle, Nicomachean Ethics II.1, II.6 · habit and judgment",
                "https://classics.mit.edu/Aristotle/nicomachaen.2.ii.html"
              ],
              [
                "Confucius · Stanford Encyclopedia of Philosophy, ethical and political thought",
                "https://plato.stanford.edu/entries/confucius/"
              ]
            ]
          },
          {
            "title": "The Buddha and Ibn Sina · What do you mean by “I”?",
            "intro": "Think of a recent embarrassment. Your face warmed, a sentence replayed in your head, and you wished both would stop. Which one of those things was you?",
            "paragraphs": [
              "In an early Buddhist discourse, the Buddha examines five candidates for identification: bodily form, feeling, perception, mental formations, and consciousness. Each changes. Each can bring distress. Even consciousness resists the instruction to be exactly as we wish. What grounds do we have for treating any of them as a secure self? The exercise has a practical aim. When a feeling passes, the added conviction that it defines its owner can keep suffering alive.",
              "Centuries later, the Persian philosopher Ibn Sina asks you to imagine a person created fully formed, suspended in air, limbs apart, without sensory contact or memories. He thinks this person would affirm their own existence even without affirming the existence of a body. The experiment isolates immediate self-awareness. Its most vulnerable step is the move from what someone can recognize separately to what can exist separately. You can recognize a voice without recognizing your brother, even when it is his voice.",
              "Put the two questions side by side. Could there be awareness of existing even if every experience you identify as yours changes? A yes answer gives each thinker something. To make them direct opponents, you would still need an argument that immediate awareness reveals an enduring owner."
            ],
            "refs": [
              [
                "Early Buddhist discourse on the five aggregates · SN 22.59",
                "https://accesstoinsight.org/tipitaka/sn/sn22/sn22.059.than.html"
              ],
              [
                "Ibn Sina · Stanford Encyclopedia of Philosophy, psychology and the soul",
                "https://plato.stanford.edu/entries/ibn-sina/"
              ]
            ]
          },
          {
            "title": "Descartes and Hume · What entitles you to believe?",
            "intro": "Last night you dreamed you were awake. Today your brakes worked for the hundredth time. The dream and the brakes raise different questions about what experience can establish.",
            "paragraphs": [
              "René Descartes deliberately raises the standard to certainty. A vivid dream can feel like waking life from the inside. Push the doubt farther and imagine a deceiver manipulating even your calculations. One judgment survives the experiment: whenever you are thinking that you exist, that very activity establishes your existence at that moment. Notice how little has been recovered. The argument has yet to give you a body, a yesterday, or even a reliable memory of the previous sentence.",
              "David Hume examines the leap from observed cases to an unobserved one. Every time you have squeezed the brake lever, the wheel has slowed. The next squeeze could fail without logical contradiction. Perhaps experience proves that past patterns usually continue? That answer already assumes past success is evidence of future success. Hume calls on custom to explain how the expectation forms. The circularity concerns the ultimate justification for the inference, even when the inference is indispensable in practice.",
              "Try three claims: I am wondering about my brakes. My brakes worked yesterday. My brakes will work tomorrow. Give your strongest reason for each. A mechanic inspecting a worn cable gives you an excellent reason to revise the third claim. Can the inspection also answer Hume’s deeper question about reliance on experience?"
            ],
            "refs": [
              [
                "Descartes · Stanford Encyclopedia of Philosophy, doubt and the cogito",
                "https://plato.stanford.edu/entries/descartes-epistemology/"
              ],
              [
                "Hume, Enquiry concerning Human Understanding §IV · the argument about experience",
                "https://davidhume.org/texts/e/4"
              ]
            ]
          },
          {
            "title": "Kant and Mill · Is it ever right to break a promise?",
            "intro": "A friend lends you rent money because you promise to repay it Friday. You already know you cannot. The lie keeps you housed for another month. Which facts should settle whether you may say it?",
            "paragraphs": [
              "Immanuel Kant asks what principle you would be acting on. Suppose it is permissible for anyone in need to obtain money by promising repayment they know they cannot make. If that were a universal practice, the assurance of repayment would lose the credibility the plan needs. The maxim relies on other people observing a practice it licenses you to undermine. Kant offers another route to the problem: the false promise denies your friend the information they need to decide whether to join your plan.",
              "John Stuart Mill asks what the available choices mean for everyone’s happiness. Your housing matters. So do your friend’s own obligations, the distress of discovering the lie, and the security that reliable promises make possible. Mill gives familiar moral rules real weight because people have accumulated experience about what happens when those rules hold. An honest request for a gift or an extension belongs in the comparison. Limiting the options to lying or eviction can rig the answer.",
              "Now suppose you made the promise sincerely and an emergency arose on Thursday. The outcome for your friend may be identical. The principle on which you originally acted has changed. Work out what each thinker would ask you to do on Thursday, and whether their reasons could lead to the same phone call."
            ],
            "refs": [
              [
                "Kant’s moral philosophy · universal law and humanity",
                "https://plato.stanford.edu/entries/kant-moral/"
              ],
              [
                "Mill’s moral and political philosophy · happiness, rules, and rights",
                "https://plato.stanford.edu/entries/mill-moral-political/"
              ]
            ]
          },
          {
            "title": "Du Bois and Beauvoir · Who gets to describe a life?",
            "intro": "Imagine entering a room prepared to make an argument and realizing you are first expected to speak for an entire group. You now have two jobs. Only the people assigning you the second one can afford to overlook it.",
            "paragraphs": [
              "In the opening chapter of The Souls of Black Folk, W. E. B. Du Bois recalls a schoolgirl refusing his visiting card. An ordinary exchange reveals a boundary he had scarcely noticed. His account of double consciousness describes the strain of understanding oneself both from within and through the judgments of a society organized by the color line. The wish to be both Black and American carries a political demand: belonging should be possible without surrendering either identity.",
              "Simone de Beauvoir examines how men come to occupy the position of the supposedly universal human subject while women are cast as the Other. An individual chooses projects, but the time, safety, authority, and money to pursue them are socially distributed. Calling a constrained choice voluntary can hide the work arrangements and expectations that made the alternatives prohibitively expensive.",
              "Keep the histories distinct as you compare the arguments. Du Bois asks what it costs to see oneself through a contemptuous national gaze. Beauvoir asks how one standpoint comes to pass for the human standpoint. In the meeting, would inviting the speaker to tell a personal story restore their authority or reinforce the assignment? Identify one fact you would need before deciding."
            ],
            "refs": [
              [
                "Du Bois, The Souls of Black Folk · I, Of Our Spiritual Strivings",
                "https://www.gutenberg.org/files/408/408-h/408-h.htm"
              ],
              [
                "Simone de Beauvoir · Stanford Encyclopedia of Philosophy, The Second Sex",
                "https://plato.stanford.edu/entries/beauvoir/"
              ]
            ]
          },
          {
            "title": "John Rawls · Which rules would you accept from any seat?",
            "intro": "A town can fund an elite scholarship or make its bus network reliable enough for people working nights. More total dollars might flow from the scholarship. Some residents can barely get to work. How should the town weigh their competing claims?",
            "paragraphs": [
              "Rawls asks us to choose principles for society’s basic institutions while deprived of knowledge of our own class, talents, or conception of a good life. This veil of ignorance is a device for modeling fairness. The parties still know general facts about people and institutions. What they lose is the information that would let them tailor the rules to their own social position.",
              "Rawls gives equal basic liberties priority. He also requires fair equality of opportunity, and permits social and economic inequalities only when they work to the greatest benefit of the least advantaged. This last condition compares feasible institutional arrangements. Showing that a scholarship recipient occasionally hires someone poor does little by itself. You need to ask how the least advantaged would fare under the alternatives.",
              "Return to the town. A Millian needs evidence about the gains and losses across everyone affected. A Rawlsian asks how transportation and education fit into a wider system of opportunity. Neither theory can conjure bus ridership, likely wages, or the scholarship’s selection criteria from an armchair. Write a provisional verdict. Name the empirical finding that would reverse it and the moral principle you would still defend."
            ],
            "refs": [
              [
                "John Rawls · Stanford Encyclopedia of Philosophy, justice as fairness and the original position",
                "https://plato.stanford.edu/entries/rawls/"
              ]
            ]
          }
        ]
      }
    }
  ];
}
