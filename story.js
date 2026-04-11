// story.js — All scene data for "Student in Psychosis"
// Each scene: { id, background, characters[], speaker, text, next?, choices[]?, stats? }
// choices[]: { label, next, stats? }
// stats: object with deltas for stress, academic, relationships, selfEsteem

const STORY = {

  // ── MORNING ──────────────────────────────────────────────────────────────

  s_wake_up: {
    background: 'bg-morning',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'The alarm goes off. Light bleeds through the curtains. You sent in your final project last night — barely on time — but the weight of it hasn\'t left your chest.',
    next: 's_wake_up_2',
    stats: { stress: 5 }
  },

  s_wake_up_2: {
    background: 'bg-morning',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You have to make decisions on how to deal with the built-up stress. Today is going to require it.',
    next: 's_morning_choice'
  },

  s_morning_choice: {
    background: 'bg-morning',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You check your timetable. First lecture starts in an hour. You could go… or you could just not.',
    choices: [
      { label: 'Skip class',              next: 's_skip_class' },
      { label: 'Go to morning lecture',   next: 's_lecture' }
    ]
  },

  // ── SKIP CLASS PATH ───────────────────────────────────────────────────────

  s_skip_class: {
    background: 'bg-morning',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You decide to skip class. The bed wins. There\'s time on your hands — what do you do with it?',
    choices: [
      { label: 'Play video games all morning',  next: 's_play_games',   stats: { stress: -5,  academic: -15 } },
      { label: 'Go outside for a smoke break',  next: 's_smoke_break',  stats: { stress: -8,  selfEsteem: -5, academic: -15 } }
    ]
  },

  s_play_games: {
    background: 'bg-morning',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You lose yourself in a game for hours. The stress fades — temporarily. But the lecture slides you missed aren\'t going anywhere.',
    next: 's_lunchtime'
  },

  s_smoke_break: {
    background: 'bg-street',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You step outside and light up. The nicotine takes the edge off, but deep down you know you\'re avoiding the real thing.',
    next: 's_lunchtime'
  },

  // ── LECTURE PATH ─────────────────────────────────────────────────────────

  s_lecture: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',   sprite: 'char-player',  label: 'You' },
      { pos: 'center', sprite: 'char-teacher', label: 'Prof. Lee' }
    ],
    speaker: 'Prof. Lee',
    text: '"Good morning, everyone. Let\'s pick up where we left off." You made it. The lecture hall\'s hum is almost calming.',
    next: 's_lecture_choice',
    stats: { academic: 5 }
  },

  s_lecture_choice: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',   sprite: 'char-player',    label: 'You' },
      { pos: 'right',  sprite: 'char-classmate', label: 'Sam' }
    ],
    speaker: null,
    text: 'Sam leans over and grins. Do you actually focus on the lecture, or goof off together?',
    choices: [
      { label: 'Goof off and whisper jokes with Sam',   next: 's_goof_off',  stats: { stress: -5, academic: -5,  relationships: 5 } },
      { label: 'Pay attention and take notes',          next: 's_study',     stats: { academic: 10, selfEsteem: 5 } }
    ]
  },

  s_goof_off: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',   sprite: 'char-player',    label: 'You' },
      { pos: 'right',  sprite: 'char-classmate', label: 'Sam' }
    ],
    speaker: 'Sam',
    text: '"You see the slide? That graph looks like a dog." The lecture passes in whispers and stifled laughter. Fun — but the key points went over your head.',
    next: 's_lunchtime'
  },

  s_study: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',   sprite: 'char-player',  label: 'You' },
      { pos: 'center', sprite: 'char-teacher', label: 'Prof. Lee' }
    ],
    speaker: null,
    text: 'You take careful notes. It\'s hard to concentrate through the fatigue, but you push through. There\'s a small pride in that.',
    next: 's_lunchtime'
  },

  // ── LUNCHTIME ────────────────────────────────────────────────────────────

  s_lunchtime: {
    background: 'bg-cafeteria',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'The morning passes. The cafeteria is crowded and loud. You grab food and look around. It\'s time for lunch — do you spend some time with friends or sneak off for some alone time?',
    choices: [
      { label: 'Sneak off to play phone in the toilet cubicle',  next: 's_phone_toilet',  stats: { stress: -5,  relationships: -5,  selfEsteem: -5 } },
      { label: 'Sit with friends and talk for a while',          next: 's_talk_friends',  stats: { stress: -10, relationships: 10 } }
    ]
  },

  s_phone_toilet: {
    background: 'bg-cafeteria',
    characters: [],
    speaker: null,
    text: 'You lock yourself in a bathroom cubicle and scroll mindlessly for thirty minutes. Time disappears. You emerge feeling hollow, a little ashamed.',
    next: 's_afternoon_class_arrival'
  },

  s_talk_friends: {
    background: 'bg-cafeteria',
    characters: [
      { pos: 'left',  sprite: 'char-player', label: 'You' },
      { pos: 'right', sprite: 'char-friend', label: 'Alex' }
    ],
    speaker: 'Alex',
    text: '"Where have you been hiding? Sit down." The laughter is genuine. For a moment, you almost forget about the stress. You feel a little more human.',
    next: 's_afternoon_class_arrival'
  },

  // ── AFTERNOON CLASS ───────────────────────────────────────────────────────

  s_afternoon_class_arrival: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',   sprite: 'char-player',  label: 'You' },
      { pos: 'center', sprite: 'char-teacher', label: 'Prof. Lee' }
    ],
    speaker: null,
    text: 'Next is the class you\'ve been dreading. The room buzzes with nervous energy. Prof. Lee moves between the rows, handing back graded projects.',
    next: 's_failing_grade',
    stats: { stress: 10 }
  },

  s_failing_grade: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',  sprite: 'char-player', label: 'You' },
      { pos: 'right', sprite: 'char-friend', label: 'Alex' }
    ],
    speaker: null,
    text: 'Your heart drops. A failing grade. You look up and see Alex beaming — top marks in the whole class. The gap between you feels enormous.',
    next: 's_grade_choice',
    stats: { stress: 15, selfEsteem: -10 }
  },

  s_grade_choice: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',  sprite: 'char-player', label: 'You' },
      { pos: 'right', sprite: 'char-friend', label: 'Alex' }
    ],
    speaker: null,
    text: 'The shame burns. Everyone is packing up. The teacher\'s laptop sits open on the desk unattended. What do you do?',
    choices: [
      { label: 'Sabotage Alex — they have the highest grade',  next: 's_sabotage',    stats: { selfEsteem: -10, relationships: -15, stress: 5 } },
      { label: 'Accept the failing grade and move on',        next: 's_accept_grade', stats: { selfEsteem: 5 } }
    ]
  },

  // ── SABOTAGE PATH ────────────────────────────────────────────────────────

  s_sabotage: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',  sprite: 'char-player', label: 'You' },
      { pos: 'right', sprite: 'char-friend', label: 'Alex' }
    ],
    speaker: null,
    text: 'Embarrassed by your own failure, you glance around and access the grade records on the unattended computer. Your hands are shaking.',
    next: 's_sabotage_choice'
  },

  s_sabotage_choice: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',  sprite: 'char-player', label: 'You' },
      { pos: 'right', sprite: 'char-friend', label: 'Alex' }
    ],
    speaker: null,
    text: 'You have access to the grades. Two options cross your mind.',
    choices: [
      { label: 'Swap your grade with Alex\'s — give yourself the top mark',       next: 's_swap_grades',   stats: { selfEsteem: -15, relationships: -20 } },
      { label: 'Change Alex\'s grade down to match yours, so you\'re not alone',  next: 's_change_grade',  stats: { selfEsteem: -10, relationships: -15 } }
    ]
  },

  s_swap_grades: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',  sprite: 'char-player', label: 'You' },
      { pos: 'right', sprite: 'char-friend', label: 'Alex' }
    ],
    speaker: null,
    text: 'Done. You close the laptop and walk away. Alex will be devastated when they see their grade changed. A cold feeling settles in your gut.',
    next: 's_end_of_day'
  },

  s_change_grade: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',  sprite: 'char-player', label: 'You' },
      { pos: 'right', sprite: 'char-friend', label: 'Alex' }
    ],
    speaker: null,
    text: 'You drag Alex\'s mark down to match yours. At least you won\'t feel alone at the bottom. But what kind of person does that?',
    next: 's_end_of_day'
  },

  // ── ACCEPT GRADE PATH ────────────────────────────────────────────────────

  s_accept_grade: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',  sprite: 'char-player',  label: 'You' },
      { pos: 'center', sprite: 'char-teacher', label: 'Prof. Lee' }
    ],
    speaker: null,
    text: 'You stare at the grade. It stings — but it\'s yours. This could impact future endeavours. Do you keep this shame to yourself, or try to get help from the teacher?',
    choices: [
      { label: 'Keep it to yourself — fold the paper away and say nothing',  next: 's_keep_quiet',   stats: { stress: 10, selfEsteem: -5 } },
      { label: 'Ask Prof. Lee for help after class',                         next: 's_ask_teacher',  stats: { stress: -8, academic: 10, selfEsteem: 10, relationships: 5 } }
    ]
  },

  s_keep_quiet: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You tuck the paper into your bag and say nothing. The shame settles in your chest like a stone that\'ll stay there for a while.',
    next: 's_end_of_day'
  },

  s_ask_teacher: {
    background: 'bg-classroom',
    characters: [
      { pos: 'left',   sprite: 'char-player',  label: 'You' },
      { pos: 'center', sprite: 'char-teacher', label: 'Prof. Lee' }
    ],
    speaker: 'Prof. Lee',
    text: '"I\'m glad you came to me. Let\'s work out a study plan." You wait until the room empties. The conversation is honest, a little humbling — but Prof. Lee offers extra credit and a path forward.',
    next: 's_end_of_day'
  },

  // ── END OF DAY ───────────────────────────────────────────────────────────

  s_end_of_day: {
    background: 'bg-afterschool',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'The class ends. The afternoon sun cuts through the corridor windows. You step outside — golden light, cool air. The class ends. Do you spend time with friends? Or join a club?',
    next: 's_afterschool_choice'
  },

  s_afterschool_choice: {
    background: 'bg-afterschool',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'Two groups come into view: a rough-edged crowd waving you over by the fence, and a notice board with a drama club flyer.',
    choices: [
      { label: 'Hang out with the delinquent group after school',  next: 's_delinquent_group' },
      { label: 'Head to the extra-curricular drama club',          next: 's_join_club',  stats: { relationships: 5 } }
    ]
  },

  // ── DELINQUENT PATH ──────────────────────────────────────────────────────

  s_delinquent_group: {
    background: 'bg-street',
    characters: [
      { pos: 'left',  sprite: 'char-player',  label: 'You' },
      { pos: 'right', sprite: 'char-stranger', label: 'Stranger' }
    ],
    speaker: null,
    text: 'You fall in with the group. The energy is chaotic but distracting. Then someone issues a challenge. "Everyone grab something from the corner store. Prove you belong."',
    next: 's_shoplift',
    stats: { stress: 8 }
  },

  s_shoplift: {
    background: 'bg-street',
    characters: [
      { pos: 'left',  sprite: 'char-player',  label: 'You' },
      { pos: 'right', sprite: 'char-stranger', label: 'Stranger' }
    ],
    speaker: null,
    text: 'Someone in the group challenges you and the whole group to shoplift. You pocket something small. Then a hand grabs your shoulder. The shopkeeper. The others scatter.',
    next: 's_shoplift_caught',
    stats: { stress: 12, selfEsteem: -12, relationships: -8 }
  },

  s_shoplift_caught: {
    background: 'bg-street',
    characters: [
      { pos: 'left',  sprite: 'char-player',  label: 'You' },
      { pos: 'right', sprite: 'char-stranger', label: 'Shopkeeper' }
    ],
    speaker: null,
    text: '"Empty your pockets. I\'m calling the police." You\'re caught. The friends who dared you are gone. Now you have a choice.',
    next: 's_shoplift_choice'
  },

  s_shoplift_choice: {
    background: 'bg-street',
    characters: [
      { pos: 'left',  sprite: 'char-player',  label: 'You' },
      { pos: 'right', sprite: 'char-stranger', label: 'Shopkeeper' }
    ],
    speaker: null,
    text: 'The shopkeeper stares. What do you do?',
    choices: [
      { label: 'Turn yourself in and take responsibility',  next: 's_turn_in',      stats: { selfEsteem: 8,   stress: 8,  relationships: 5 } },
      { label: 'Blame it on a friend',                     next: 's_blame_friend',  stats: { selfEsteem: -20, relationships: -25 } }
    ]
  },

  s_turn_in: {
    background: 'bg-street',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You own it. Your parents will find out. It\'s humiliating. But as you walk away, some thin thread of integrity stays intact.',
    next: 's_meet_dealer'
  },

  s_blame_friend: {
    background: 'bg-street',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You point at someone else. Their eyes go wide as the shopkeeper rounds on them. You slip out the door. The guilt follows you down the street.',
    next: 's_meet_dealer'
  },

  // ── CLUB PATH ────────────────────────────────────────────────────────────

  s_join_club: {
    background: 'bg-club',
    characters: [
      { pos: 'left',  sprite: 'char-player',    label: 'You' },
      { pos: 'right', sprite: 'char-classmate', label: 'Sam' }
    ],
    speaker: null,
    text: 'The club room is warm and busy. Sam waves you over. But you can\'t stop thinking about that failing grade. The pressure inside keeps building.',
    next: 's_club_choice'
  },

  s_club_choice: {
    background: 'bg-club',
    characters: [
      { pos: 'left',  sprite: 'char-player',    label: 'You' },
      { pos: 'right', sprite: 'char-classmate', label: 'Sam' }
    ],
    speaker: null,
    text: 'The frustration peaks. How do you handle it?',
    choices: [
      { label: 'Lash out and cause a public disturbance',        next: 's_disturbance',    stats: { stress: -5, relationships: -20, selfEsteem: -10 } },
      { label: 'Push through it and socialize with club members', next: 's_socialize_club', stats: { stress: -10, relationships: 15, selfEsteem: 5 } }
    ]
  },

  s_disturbance: {
    background: 'bg-club',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You snap. A chair scrapes back, your voice rises. The room goes silent. Everyone stares. You storm out, cheeks burning.',
    next: 's_walk_home'
  },

  s_socialize_club: {
    background: 'bg-club',
    characters: [
      { pos: 'left',  sprite: 'char-player',    label: 'You' },
      { pos: 'right', sprite: 'char-classmate', label: 'Sam' }
    ],
    speaker: 'Sam',
    text: '"You okay? You seem off." Talking helps. By the end of the session you\'re almost smiling — a real one, not the polite kind.',
    next: 's_walk_home'
  },

  s_walk_home: {
    background: 'bg-street',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You start the walk home. The sky has turned that deep dusk purple. The day sits heavy on your shoulders.',
    next: 's_meet_dealer'
  },

  // ── WAY HOME / DRUG DEALER ───────────────────────────────────────────────

  s_meet_dealer: {
    background: 'bg-street',
    characters: [
      { pos: 'left',  sprite: 'char-player', label: 'You' },
      { pos: 'right', sprite: 'char-dealer', label: 'Stranger' }
    ],
    speaker: null,
    text: 'On the way home, you pass an alley. A man steps out — clearly selling drugs. He glances around nervously. Nobody else is watching.',
    next: 's_dealer_choice',
    stats: { stress: 5 }
  },

  s_dealer_choice: {
    background: 'bg-street',
    characters: [
      { pos: 'left',  sprite: 'char-player', label: 'You' },
      { pos: 'right', sprite: 'char-dealer', label: 'Stranger' }
    ],
    speaker: null,
    text: 'Do you report them to the authorities or turn a blind eye and keep walking?',
    choices: [
      { label: 'Report the dealer to the police',    next: 's_report_dealer',  stats: { selfEsteem: 10, stress: 5,  relationships: 5 } },
      { label: 'Turn a blind eye and keep walking',  next: 's_blind_eye',      stats: { selfEsteem: -5 } }
    ]
  },

  s_report_dealer: {
    background: 'bg-street',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You take note of the location and send a message to the police. Your hands are shaking a little. It felt right. It still does.',
    next: 's_get_home'
  },

  s_blind_eye: {
    background: 'bg-street',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You put your head down and walk faster. It\'s not your problem. You repeat that to yourself the rest of the way home.',
    next: 's_get_home'
  },

  // ── HOME ─────────────────────────────────────────────────────────────────

  s_get_home: {
    background: 'bg-home',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'Home at last. The apartment is quiet. Dishes in the sink, a pile of laundry on the chair. Your phone buzzes with messages in the group chat.',
    next: 's_home_choice'
  },

  s_home_choice: {
    background: 'bg-home',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'When you get home, do you procrastinate and talk with friends, or do your chores right away?',
    choices: [
      { label: 'Dive into the group chat — procrastinate the chores',  next: 's_talk_nonsense',  stats: { stress: -5,  selfEsteem: -5 } },
      { label: 'Get the chores done first',                            next: 's_do_chores',      stats: { stress: -10, selfEsteem: 10 } }
    ]
  },

  s_talk_nonsense: {
    background: 'bg-home',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You sink into the conversation. Memes, gossip, nothing important. Hours slip past. The dishes are still there. You feel a little behind.',
    next: 's_rest_time'
  },

  s_do_chores: {
    background: 'bg-home',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You clean up, tidy your desk, and lay out your things for tomorrow. Small wins add up. The apartment looks better, and so does your mood.',
    next: 's_rest_time'
  },

  // ── BEDTIME ──────────────────────────────────────────────────────────────

  s_rest_time: {
    background: 'bg-night',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'The apartment is quiet. It\'s time for rest. Do you doomscroll and procrastinate sleeping, or read a book and go to sleep at a reasonable time?',
    choices: [
      { label: 'Doomscroll until the early hours of the morning',  next: 's_doomscroll',  stats: { stress: 15, selfEsteem: -10 } },
      { label: 'Read a book and go to sleep at a reasonable time', next: 's_read_book',   stats: { stress: -15, selfEsteem: 10 } }
    ]
  },

  s_doomscroll: {
    background: 'bg-night',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'Blue light. One video leads to another. At 3am you finally pass out, phone still in hand, brain still buzzing. Tomorrow is going to hurt.',
    next: 's_ending'
  },

  s_read_book: {
    background: 'bg-night',
    characters: [
      { pos: 'center', sprite: 'char-player', label: 'You' }
    ],
    speaker: null,
    text: 'You set your phone across the room and pick up a book. The words slow your thoughts. You\'re asleep by eleven. Tomorrow feels manageable.',
    next: 's_ending'
  },

  // ── ENDING (resolved dynamically by engine) ───────────────────────────────

  s_ending: {
    background: 'bg-ending',
    characters: [],
    special: 'ending'
  }

};

// ── ENDINGS ───────────────────────────────────────────────────────────────────
// Resolved by engine based on final hidden stats.

const ENDINGS = {
  burnout: {
    title: 'Ending: Burnout',
    subtitle: (stats) => {
      if (stats.stress >= 85) return 'You were running on empty long before the day was over.';
      if (stats.selfEsteem <= 20) return 'A day defined by self-doubt that slowly eroded every decision.';
      if (stats.academic <= 20) return 'Academic pressure became a wall you could no longer see over.';
      if (stats.relationships <= 30) return 'You got through the day — but you got through it alone.';
      return 'Accumulated stress overwhelmed your coping resources today.';
    },
    text: 'The days that follow blur together. The stress you carried all day never really found a release — just more pressure layered on top of old pressure. You stop showing up. Assignments pile up. Friends grow distant, unsure of how to reach you. The year ends with regret, unfinished work, and a vague promise to yourself that next time will be different. But there is no plan for how.\n\n— Seek support. Things can change.',
    reflection: (stats) => {
      const parts = [];

      // Stress
      if (stats.stress >= 85) {
        parts.push('Your stress reached a critical point that left almost no room for clear thinking or good decisions. At this level, the nervous system shifts into survival mode — and survival mode is not compatible with studying, connecting, or planning ahead.');
      } else if (stats.stress >= 70) {
        parts.push('Your stress level stayed critically high throughout the day. In CBT terms, you may have fallen into an avoidance cycle — where each stressor pushed you toward short-term relief that made the underlying problems worse.');
      }

      // Academic
      if (stats.academic <= 20) {
        parts.push('Academic engagement collapsed almost entirely. When we feel we have no control over an outcome, learned helplessness can set in — a state where even available effort feels pointless. This is a recognisable pattern, and it is reversible.');
      } else if (stats.academic <= 35) {
        parts.push('Academic self-efficacy took a serious hit. Research shows that when we believe we\'ve already failed, we disengage as a protective strategy — but disengagement compounds the very outcome we feared.');
      }

      // Self-esteem
      if (stats.selfEsteem <= 20) {
        parts.push('Self-esteem reached a very low point today. When the internal critic is this loud, it colours every interaction — making neutral events feel like personal failures and small setbacks feel catastrophic. Cognitive restructuring can help challenge these distortions.');
      } else if (stats.selfEsteem <= 35) {
        parts.push('Low self-esteem shaped many of your choices today. Negative core beliefs ("I can\'t handle this", "I\'m not good enough") acted as a filter that made difficult situations feel unsurvivable.');
      }

      // Relationships
      if (stats.relationships <= 25) {
        parts.push('Social support fell to nearly zero. Complete isolation during a crisis removes the single most effective buffer against stress that humans have. Reaching out — even once, even briefly — changes the trajectory.');
      } else if (stats.relationships <= 40) {
        parts.push('Social connections eroded during the day. Isolation is both a symptom and a driver of burnout — each withdrawn moment made the next one feel more necessary.');
      }

      // Dominant factor callout
      const lowest = Object.entries(stats).reduce((a, b) => a[1] < b[1] ? a : b);
      if (lowest[0] === 'selfEsteem' && stats.stress < 70) {
        parts.push('Interestingly, your stress wasn\'t the main driver here — it was self-worth. Low self-esteem can trigger burnout even when external pressure is moderate, because the internal pressure never switches off.');
      } else if (lowest[0] === 'relationships' && stats.stress < 70) {
        parts.push('The most significant factor today wasn\'t workload — it was disconnection. Humans are wired for social regulation; without it, even manageable stress becomes overwhelming.');
      }

      parts.push('Burnout is not a character flaw. It\'s a signal that demands exceeded resources for too long. Recognising the pattern is the first step toward changing it.');
      return parts.join(' ');
    }
  },

  recovered: {
    title: 'Ending: On the Mend',
    subtitle: (stats) => {
      if (stats.stress > 60 && stats.relationships >= 50) return 'Still stressed — but the connections you kept made all the difference.';
      if (stats.academic >= 60 && stats.selfEsteem < 50) return 'You did the work even when you didn\'t believe in yourself. That matters.';
      if (stats.relationships >= 60 && stats.academic < 50) return 'You prioritised people over performance — a more human kind of success.';
      if (stats.selfEsteem >= 55 && stats.stress > 55) return 'Pressure was high, but your sense of self held steady underneath it.';
      return 'A mixed day — but you found moments of genuine resilience.';
    },
    text: 'It wasn\'t a perfect day. You made choices you\'re not entirely proud of. But somewhere in the middle of it all, you also made some good ones — moments where you chose honesty, or connection, or simply tried. The mixture of regret and resilience leaves you with something rarer than a clean slate: self-awareness. Tomorrow, you\'ll try a little harder, and you know it.\n\n— Growth isn\'t linear. Keep going.',
    reflection: (stats) => {
      const parts = [];

      // Stress
      if (stats.stress > 65) {
        parts.push('Stress stayed high, but you still made constructive choices despite it. That\'s harder than it sounds — acting on values rather than impulse under pressure is a core skill in dialectical behaviour therapy, and you practised it today.');
      } else if (stats.stress > 50) {
        parts.push('Stress remained elevated, but you didn\'t let it fully dictate your behaviour. That gap between feeling overwhelmed and choosing a constructive response is exactly what emotion regulation looks like in practice.');
      } else {
        parts.push('You managed to bring your stress down through the day — a sign that at least some of your coping strategies are working, even if they weren\'t all healthy ones.');
      }

      // Academic
      if (stats.academic >= 60) {
        parts.push('Academically, you performed better than the situation might have predicted. Showing up and engaging when things feel uncertain is a form of courage that often goes unrecognised.');
      } else if (stats.academic >= 45) {
        parts.push('Your academic engagement was inconsistent, but you showed up when it counted. Effort buffering — doing enough to keep the door open — is a valid adaptive strategy when resources are stretched.');
      } else {
        parts.push('Academic engagement was low today, but it didn\'t spiral into complete withdrawal. That floor — the minimum you maintained — is what kept options open for tomorrow.');
      }

      // Self-esteem
      if (stats.selfEsteem >= 55) {
        parts.push('Your self-esteem held up reasonably well, which gave you a foundation to make decisions from rather than just react. A stable sense of self-worth acts as a buffer against stress — you felt that today.');
      } else if (stats.selfEsteem < 40) {
        parts.push('Self-doubt was a background noise throughout the day. Even so, you acted against it at key moments — which is exactly what behavioural activation looks like: doing the right thing before you feel ready to.');
      }

      // Relationships
      if (stats.relationships >= 60) {
        parts.push('You invested meaningfully in at least one relationship today. Social connection doesn\'t just feel good — it downregulates the stress response at a physiological level. Those moments mattered more than they may have seemed.');
      } else if (stats.relationships >= 45) {
        parts.push('You maintained some social connections today. Even brief positive interactions are shown to buffer against stress and reinforce a sense of belonging, which is protective for mental health.');
      } else {
        parts.push('Relationships took a back seat today. That\'s understandable when internal resources are stretched — but reconnecting, even in small ways, tends to restore energy rather than drain it.');
      }

      parts.push('The "recovered" path reflects what most real days look like: imperfect, effortful, and ultimately survivable. Self-compassion about the difficult choices is just as important as reflecting on them honestly.');
      return parts.join(' ');
    }
  },

  thriving: {
    title: 'Ending: Thriving',
    subtitle: (stats) => {
      if (stats.relationships >= 75 && stats.stress <= 35) return 'Connected, grounded, and genuinely at ease — a rare kind of day.';
      if (stats.academic >= 75 && stats.selfEsteem >= 70) return 'Confidence and effort compounded each other into something real today.';
      if (stats.stress <= 30) return 'Remarkably calm under pressure — your coping toolkit clearly works.';
      if (stats.selfEsteem >= 75) return 'You moved through today with a quiet confidence that shaped every choice.';
      return 'Healthy coping and genuine connection defined your day.';
    },
    text: 'You close your eyes feeling tired, but grounded. The failing grade stung — but you faced it honestly. The people you connected with today feel real, not just convenient. The choices that cost you something were still the right ones. As sleep settles in, you\'re already thinking about tomorrow — not with dread, but with quiet, steady determination.\n\n— This is what healthy coping feels like. Remember it.',
    reflection: (stats) => {
      const parts = [];

      // Stress
      if (stats.stress <= 30) {
        parts.push('Your stress stayed remarkably low — not through luck, but because of how you responded to difficulty. You didn\'t avoid challenges; you processed them. That distinction is the whole game.');
      } else if (stats.stress <= 45) {
        parts.push('You kept stress at a manageable level — not by avoiding difficulty, but by responding to it constructively. This is active coping: facing stressors directly rather than suppressing or escaping them.');
      }

      // Academic
      if (stats.academic >= 75) {
        parts.push('Academic engagement was exceptionally strong. You treated the work as something meaningful rather than just a threat to manage — and that shift in framing, from threat to challenge, is associated with significantly better performance outcomes in research.');
      } else if (stats.academic >= 60) {
        parts.push('Strong academic engagement throughout the day reflects what psychologists call "task-oriented coping" — focusing energy on what you can actually control rather than catastrophising about outcomes.');
      }

      // Self-esteem
      if (stats.selfEsteem >= 75) {
        parts.push('Self-esteem was notably high today. This isn\'t arrogance — it\'s a secure foundation that allows you to take feedback, admit mistakes, and ask for help without those things feeling like threats to your identity.');
      } else if (stats.selfEsteem >= 60) {
        parts.push('High self-esteem shaped your decisions in a positive feedback loop: believing you could handle challenges made you more likely to try, and trying reinforced the belief. This is the opposite of the avoidance spiral.');
      }

      // Relationships
      if (stats.relationships >= 70) {
        parts.push('Relationships thrived today. You gave energy to others and drew energy back — that reciprocity is the hallmark of genuinely supportive social networks, as opposed to transactional ones.');
      } else if (stats.relationships >= 55) {
        parts.push('You invested in relationships today, and it paid off. Social support is one of the most robust protective factors against stress and psychopathology in the research literature.');
      }

      // Standout strength
      const highest = Object.entries({ stress: 100 - stats.stress, academic: stats.academic, relationships: stats.relationships, selfEsteem: stats.selfEsteem })
        .reduce((a, b) => a[1] > b[1] ? a : b);
      if (highest[0] === 'stress' && stats.stress <= 35) {
        parts.push('Your standout strength today was stress regulation. That skill — more than raw intelligence or effort — predicts long-term academic and personal wellbeing more reliably than almost any other factor.');
      } else if (highest[0] === 'relationships' && stats.relationships >= 70) {
        parts.push('Your greatest strength today was relational. The capacity to connect authentically, especially under pressure, is rare — and it compounds over time into a network that carries you through harder days than this one.');
      } else if (highest[0] === 'selfEsteem' && stats.selfEsteem >= 70) {
        parts.push('Your greatest asset today was self-belief. Not blind optimism — the kind of self-trust that lets you act even when outcomes are uncertain. That\'s what separates people who grow from people who stall.');
      }

      parts.push('Thriving doesn\'t mean the absence of difficulty — it means having the tools, connections, and self-belief to move through difficulty without losing yourself. You demonstrated all three today.');
      return parts.join(' ');
    }
  }
};
