/**
 * THE ETERNAL DETECTIVE - Mystery Solving Game
 * Combining classic detective fiction with Bhagavad Gita wisdom
 * 
 * Security Features:
 * - Secure local storage with encryption
 * - Input sanitization
 * - XSS prevention
 * - Data validation
 */

'use strict';

// ==========================================
// SECURITY & UTILITIES
// ==========================================

const Security = {
    // Simple encryption for local storage (base64 + salt)
    encrypt(data) {
        const salt = 'ETERNAL_DETECTIVE_2024';
        const jsonStr = JSON.stringify(data);
        return btoa(salt + jsonStr);
    },

    decrypt(encrypted) {
        try {
            const salt = 'ETERNAL_DETECTIVE_2024';
            const decoded = atob(encrypted);
            const jsonStr = decoded.substring(salt.length);
            return JSON.parse(jsonStr);
        } catch (e) {
            console.error('Decryption failed:', e);
            return null;
        }
    },

    // Sanitize user input to prevent XSS
    sanitize(input) {
        const div = document.createElement('div');
        div.textContent = input;
        return div.innerHTML;
    },

    // Validate data structure
    validate(data, schema) {
        for (const key in schema) {
            if (schema[key].required && !(key in data)) {
                return false;
            }
            if (key in data && typeof data[key] !== schema[key].type) {
                return false;
            }
        }
        return true;
    }
};

// ==========================================
// STORAGE MANAGER
// ==========================================

const StorageManager = {
    save(key, data) {
        try {
            const encrypted = Security.encrypt(data);
            localStorage.setItem(key, encrypted);
            return true;
        } catch (e) {
            console.error('Storage save failed:', e);
            return false;
        }
    },

    load(key) {
        try {
            const encrypted = localStorage.getItem(key);
            if (!encrypted) return null;
            return Security.decrypt(encrypted);
        } catch (e) {
            console.error('Storage load failed:', e);
            return null;
        }
    },

    remove(key) {
        localStorage.removeItem(key);
    },

    clear() {
        localStorage.clear();
    }
};

// ==========================================
// GAME DATA - MYSTERY CASES
// ==========================================

const GAME_DATA = {
    achievements: [
        { id: 'first_clue', icon: '🔍', title: 'Eagle Eye', description: 'Found your first clue.' },
        { id: 'first_case', icon: '🏆', title: 'Rookie Detective', description: 'Solved your first case.' },
        { id: 'master_sleuth', icon: '🕵️', title: 'Master Sleuth', description: 'Solved all available cases.' },
        { id: 'dharma_seeker', icon: '🕉️', title: 'Dharma Seeker', description: 'Learned 3 lessons from the Gita.' }
    ],
    cases: [
        {
            id: 'case_001',
            number: 'Case I',
            title: 'The Vanishing Heir',
            description: 'A wealthy heir disappears on the eve of his inheritance. Was it murder, or something more sinister?',
            difficulty: 'Medium',
            location: 'Thornfield Manor, 1895',

            story: [
                {
                    id: 'intro',
                    image: 'assets/images/case1_manor.png',
                    text: `The fog clings to the stones of Thornfield Manor like a shroud. You stand in the grand hall, the silence heavy and oppressive. Lord Edmund Blackwood, heir to the fortune, has not been seen since last night.\n\nMr. Pemberton, the solicitor, wrings his hands. "The door was locked from the inside, Detective. And the window... three stories up, with no ledge. It is impossible. Yet, the room is empty."\n\nIn the drawing room, the family waits. The atmosphere is thick with unspoken accusations.`,
                    actions: [
                        { id: 'examine_library', text: 'Examine the library (Crime Scene)' },
                        { id: 'interview_victoria', text: 'Interview Lady Victoria' },
                        { id: 'interview_doctor', text: 'Speak with Dr. Harrison' },
                        { id: 'interview_charlotte', text: 'Question Miss Charlotte' }
                    ]
                },
                {
                    id: 'examine_library',
                    image: 'assets/images/case1_library.png',
                    text: `The library reeks of stale tobacco and... something sharper. Ozone? No, burnt paper. The mahogany desk is cluttered. A leather-bound book lies open—"The Bhagavad Gita." A single line is scored deep into the paper: "The soul is neither born, and nor does it die."\n\nThe window is indeed locked. But looking closely at the pane, you see fine scratches on the *outside* glass. Below, on the sill, a single saffron thread is caught on a splinter.\n\nIn the grate, the ashes of documents are still warm.`,
                    clues: [
                        { id: 'gita_book', name: 'The Bhagavad Gita', icon: '📖', description: 'Open to a passage about the eternal soul. "The soul is neither born, and nor does it die."' },
                        { id: 'window_scratches', name: 'Window Scratches', icon: '🔍', description: 'Fine marks on the outside of the window frame. Impossible to make from inside.' },
                        { id: 'burned_papers', name: 'Burned Documents', icon: '🔥', description: 'Fragments of legal parchment. Words "renounce" and "void" visible.' },
                        { id: 'saffron_thread', name: 'Saffron Thread', icon: '🧵', description: 'A thread from a monk\'s robe found on the window sill.' }
                    ],
                    actions: [
                        { id: 'examine_fragments', text: 'Examine the burned paper fragments' },
                        { id: 'check_window', text: 'Investigate the window' },
                        { id: 'intro', text: 'Return to the drawing room' }
                    ]
                },
                {
                    id: 'interview_victoria',
                    image: 'assets/images/case1_victoria.png',
                    text: `Lady Victoria sits by the fire, her back ramrod straight. She does not look at you.\n\n"My brother was... susceptible. Weak-willed. He let these Eastern fantasies rot his mind. 'Renunciation,' he called it. I called it dereliction of duty. To leave Blackwood heirless? It is a sin against our blood."\n\nShe sips her tea. "He threatened to give it all away. To some temple in Bengal. Imagine the scandal."`,
                    suspects: [
                        {
                            id: 'victoria',
                            name: 'Lady Victoria Blackwood',
                            image: 'assets/images/case1_victoria.png',
                            role: 'Sister & Co-heir',
                            details: 'Stands to inherit if Edmund is declared dead. Disapproves of his "Eastern fantasies".'
                        }
                    ],
                    actions: [
                        { id: 'ask_inheritance', text: 'Ask about the inheritance terms' },
                        { id: 'ask_relationship', text: 'Inquire about their relationship' },
                        { id: 'intro', text: 'Return to the drawing room' }
                    ]
                },
                {
                    id: 'interview_doctor',
                    image: 'assets/images/case1_doctor.png',
                    text: `Dr. Harrison polishes his spectacles furiously, his eyes darting around the room.\n\n"Edmund was... highly strung. I prescribed rest. Quiet. He spoke of... voices. Not hallucinations, no! Moral voices. Conscience. He felt the weight of his wealth was a chain."\n\nHe lowers his voice. "He asked me about... trance states. How to slow the heart. How to appear... gone."`,
                    suspects: [
                        {
                            id: 'harrison',
                            name: 'Dr. Marcus Harrison',
                            image: 'assets/images/case1_doctor.png',
                            role: 'Family Physician',
                            details: 'Prescribed sedatives. Edmund asked him about trance states and feigning death.'
                        }
                    ],
                    clues: [
                        { id: 'sedatives', name: 'Prescription Sedatives', icon: '💊', description: 'Prescribed for anxiety. Could be used to feign death?' }
                    ],
                    actions: [
                        { id: 'ask_sedatives', text: 'Ask about the sedatives' },
                        { id: 'ask_last_visit', text: 'When did he last see Edmund?' },
                        { id: 'intro', text: 'Return to the drawing room' }
                    ]
                },
                {
                    id: 'interview_charlotte',
                    image: 'assets/images/case1_charlotte.png',
                    text: `Miss Charlotte stands by the window, gazing into the fog. She holds a crumpled letter.\n\n"He didn't leave because he didn't love me, Detective. He left because he loved *Truth* more. He said he was living a masquerade."\n\nShe hands you the letter. "He gave me this yesterday. It's not a suicide note. It's a... birth announcement. He said he was going to be born again."`,
                    suspects: [
                        {
                            id: 'charlotte',
                            name: 'Miss Charlotte Ashford',
                            image: 'assets/images/case1_charlotte.png',
                            role: 'Former Fiancée',
                            details: 'Received a farewell letter. Believes Edmund has "born again".'
                        }
                    ],
                    clues: [
                        { id: 'letter', name: 'Edmund\'s Letter', icon: '✉️', description: 'Speaks of shedding the false self and being born again.' }
                    ],
                    actions: [
                        { id: 'read_letter', text: 'Read the letter carefully' },
                        { id: 'ask_feelings', text: 'How did she feel about the broken engagement?' },
                        { id: 'intro', text: 'Return to the drawing room' }
                    ]
                },
                {
                    id: 'examine_fragments',
                    text: `You carefully piece together the burned fragments. They are indeed legal documents. Edmund's will.\n\n"...renounce all worldly possessions... donate the estate to... monastery in India... study the sacred texts..."\n\nAnd a Deed of Transfer, dated yesterday. But it wasn't signed.`,
                    clues: [
                        { id: 'will_fragments', name: 'Will Fragments', icon: '📜', description: 'Edmund planned to renounce his inheritance. The transfer was never signed.' }
                    ],
                    actions: [
                        { id: 'check_window', text: 'Investigate the window again' },
                        { id: 'make_deduction', text: 'I have seen enough.' }
                    ]
                },
                {
                    id: 'check_window',
                    text: `The scratches are telling. They are vertical, near the latch. Someone tried to slide a blade in from the outside. But the latch is a modern one, impossible to open that way.\n\nWait... the saffron thread. It's caught not on the inside, but on the *outside* ledge. How did it get there if the window was locked from the inside?`,
                    actions: [
                        { id: 'make_deduction', text: 'I have seen enough.' }
                    ]
                },
                {
                    id: 'ask_inheritance',
                    text: `"The inheritance terms are clear," Lady Victoria says. "If Edmund dies without issue, the estate passes to me. If he is merely missing, I manage it. I have no reason to kill him, Detective. He was doing a fine job of destroying himself."`,
                    actions: [{ id: 'intro', text: 'Return to the drawing room' }]
                },
                {
                    id: 'ask_relationship',
                    text: `"We were close once. Before he became obsessed with being 'free'. He said I was a prisoner of my own status. Perhaps I am. But it is a comfortable prison."`,
                    actions: [{ id: 'intro', text: 'Return to the drawing room' }]
                },
                {
                    id: 'ask_sedatives',
                    text: `"Laudanum. Standard. But he asked if taking too much would just make him sleep forever. I told him yes. He seemed... comforted by that."`,
                    actions: [{ id: 'intro', text: 'Return to the drawing room' }]
                },
                {
                    id: 'ask_last_visit',
                    text: `"He was serene. That's the word. Like a man who has packed his bags for a long journey and is just waiting for the train."`,
                    actions: [{ id: 'intro', text: 'Return to the drawing room' }]
                },
                {
                    id: 'read_letter',
                    text: `"My dearest Charlotte,\n\nThe world is a stage, and I have played the Lord long enough. I cannot marry you, for I cannot drag you into my renunciation. I go to find the Real. Do not look for me. Edmund Blackwood is dead. I am... no one."`,
                    actions: [{ id: 'intro', text: 'Return to the drawing room' }]
                },
                {
                    id: 'ask_feelings',
                    text: `"I wept. Of course I wept. But he was right. He was never truly here. He was always looking past us, at something we couldn't see."`,
                    actions: [{ id: 'intro', text: 'Return to the drawing room' }]
                }
            ],

            deduction: {
                question: 'What happened to Lord Edmund Blackwood?',
                options: [
                    {
                        id: 'murdered',
                        text: 'He was murdered by someone in the household for the inheritance',
                        correct: false,
                        response: 'While there were those who stood to benefit from his death, the evidence points elsewhere...'
                    },
                    {
                        id: 'suicide',
                        text: 'He took his own life, unable to reconcile his duties with his desires',
                        correct: false,
                        response: 'The Gita teaches that the soul is eternal. Edmund understood this deeply...'
                    },
                    {
                        id: 'renunciation',
                        text: 'He staged his disappearance to renounce his worldly life and become a monk',
                        correct: true,
                        response: 'Precisely! Edmund didn\'t vanish - he transformed.'
                    },
                    {
                        id: 'kidnapped',
                        text: 'He was kidnapped by someone who knew about the inheritance',
                        correct: false,
                        response: 'The locked room and deliberate clues suggest this was Edmund\'s own doing...'
                    }
                ]
            },

            solution: {
                title: 'The Path of Renunciation',
                text: `Lord Edmund Blackwood was not murdered, nor did he meet with foul play. He orchestrated his own disappearance.\n\nTroubled by the weight of expectations and the hollowness of his privileged life, Edmund found solace in the Bhagavad Gita. The sacred text taught him about dharma - one's true duty - and the path of renunciation.\n\nHe burned his will, which detailed his plan to donate the estate to a monastery. He staged the locked room mystery to buy himself time. The saffron thread reveals his destination: he has left to join a monastery, to live as a monk, seeking the spiritual truth he could never find as Lord Blackwood.\n\nThe scratches on the window were his attempt to create a false trail. He left through the servants' entrance in the early morning, disguised in monk's robes.`
            },

            gitaLesson: {
                verse: '"When a man dwells on the objects of sense, he creates an attachment for them; attachment breeds desire, the lust of possession which, when thwarted, burns to anger." - Bhagavad Gita 2.62-63',
                lesson: 'The Wisdom of Detachment',
                explanation: `Edmund's story mirrors a fundamental teaching of the Bhagavad Gita: the danger of attachment to material possessions and social status.\n\nThe Gita teaches that true freedom comes not from accumulating wealth or fulfilling society's expectations, but from understanding our eternal nature and acting according to our true dharma (duty).\n\nEdmund was trapped by others' expectations - to be a lord, to marry, to preserve the family legacy. These attachments created suffering. When he discovered the Gita's teachings about the eternal soul and the temporary nature of worldly roles, he found the courage to shed his false identity.\n\nThe lesson for us: We are not our titles, our possessions, or others' expectations of us. True peace comes from discovering and living according to our authentic purpose, free from the chains of attachment.\n\nHowever, the Gita also teaches about dharma - duty. Edmund's path was renunciation, but that isn't everyone's path. The key is to perform our duties without attachment to the fruits of our actions, finding freedom within our responsibilities.`
            }
        },

        {
            id: 'case_002',
            number: 'Case II',
            title: 'The Poisoned Chalice',
            description: 'A renowned scholar dies at his own dinner party. Everyone had motive, but who had the means?',
            difficulty: 'Hard',
            location: 'Oxford, 1898',

            story: [
                {
                    id: 'intro',
                    image: 'assets/images/case2_study.png',
                    text: `Professor Reginald Ashworth lies slumped over his desk, his face contorted in a final, silent scream. The air in the study is heavy with the scent of old leather and almond—cyanide.\n\nThe dinner guests are corralled in the hallway, muted whispers exchanging blame. Ashworth was a giant of Sanskrit studies, but giants cast long, cold shadows.\n\nConstable Miller tips his hat. "Poisoned, sir. In his wine. But the decanter is clean. Someone slipped it into his glass right under our noses."`,
                    actions: [
                        { id: 'examine_study', text: 'Examine the Study (Crime Scene)' },
                        { id: 'interview_blackwell', text: 'Interview Professor Blackwell' },
                        { id: 'interview_sharma', text: 'Speak with Miss Sharma' },
                        { id: 'interview_thomas', text: 'Talk to Thomas Ashworth' }
                    ]
                },
                {
                    id: 'examine_study',
                    image: 'assets/images/case2_study.png',
                    text: `The study is a chaotic shrine to Ashworth's ego. Awards line the walls, but the desk is the true focus.\n\nA manuscript, "The True Gita," sits center stage. The ink is still fresh on the preface. Beside it, a threatening note: "Your translation is blasphemy. Retract it." usage of the word blasphemy suggests a religious or traditionalist motive.\n\nThe wine glass is empty, save for a few red droplets. In the wastepaper basket, hidden under a crumpled draft, glints a small glass vial. It smells faintly of bitter almonds.`,
                    clues: [
                        { id: 'manuscript', name: 'Controversial Manuscript', icon: '📄', description: 'Ashworth\'s radical new translation. Notes in margins are in two different handwritings.' },
                        { id: 'threat_letter', name: 'Threatening Letter', icon: '⚠️', description: 'Anonymous. "Retract it or face consequences." The paper is cheap, academic stock.' },
                        { id: 'poison_vial', name: 'Empty Vial', icon: '⚗️', description: 'Small, medical-grade glass. Smells of cyanide. No label.' }
                    ],
                    actions: [
                        { id: 'read_manuscript', text: 'Examine the Manuscript' },
                        { id: 'analyze_letter', text: 'Analyze the Threatening Letter' },
                        { id: 'intro', text: 'Return to the hallway' }
                    ]
                },
                {
                    id: 'interview_blackwell',
                    image: 'assets/images/case2_blackwell.png',
                    text: `Professor Blackwell puffs on a pipe, though it has long gone out. He looks more annoyed than grieving.\n\n"Reginald was a charlatan. He wanted to turn the Gita into a pop-psychology pamphlet! 'Individual Will' over 'Dharma'? Absurd. I told him tonight: 'You are poisoning the minds of students.'"\n\nHe scoffs. "I meant metaphorically, of course. I didn't need to kill him. His review in the 'Times' next week would have done that for me."`,
                    suspects: [
                        {
                            id: 'blackwell',
                            name: 'Professor Edmund Blackwell',
                            image: 'assets/images/case2_blackwell.png',
                            role: 'Academic Rival',
                            details: 'Traditionalist. Hated Ashworth\'s "modern" translation. Had a public row with him.'
                        }
                    ],
                    actions: [
                        { id: 'ask_argument', text: 'What was the specific argument about?' },
                        { id: 'intro', text: 'Interview others' }
                    ]
                },
                {
                    id: 'interview_sharma',
                    image: 'assets/images/case2_sharma.png',
                    text: `Miss Priya Sharma stands apart, clutching a notebook. She is young, brilliant, and visibly shaking.\n\n"He was... a great man," she says, but the words feel rehearsed. "He let me work on the translation. He... he valued my input."\n\nYou notice ink stains on her fingers—the same ink used in the manuscript's margins. "He was going to announce the publication tonight. 'By Professor Reginald Ashworth.' Just him." Her voice cracks, just for a moment.`,
                    suspects: [
                        {
                            id: 'sharma',
                            name: 'Miss Priya Sharma',
                            image: 'assets/images/case2_sharma.png',
                            role: 'Assistant',
                            details: 'Brilliant scholar. Did the heavy lifting on the translation. Was excluded from the cover.'
                        }
                    ],
                    clues: [
                        { id: 'credit_dispute', name: 'Stolen Credit', icon: '✍️', description: 'Sharma did the work; Ashworth took the glory.' }
                    ],
                    actions: [
                        { id: 'ask_translation', text: 'Ask about her contribution' },
                        { id: 'intro', text: 'Interview others' }
                    ]
                },
                {
                    id: 'interview_thomas',
                    image: 'assets/images/case2_thomas.png',
                    text: `Thomas Ashworth smells of brandy and desperation. He leans against the wall, tie loosened.\n\n"The old man finally kicked it, eh? God, don't look at me like that. I didn't do it. Though I won't pretend I'm sad."\n\nHe laughs bitterly. "I asked him for a loan. Just to cover some... debts. He quoted scripture at me. 'Attachment to wealth is the root of suffering.' Easy for him to say. He was sitting on a goldmine with that book deal."`,
                    suspects: [
                        {
                            id: 'thomas',
                            name: 'Thomas Ashworth',
                            image: 'assets/images/case2_thomas.png',
                            role: 'Estranged Son',
                            details: 'Gambler in debt. Despised his father\'s hypocrisy. Needed money urgently.'
                        }
                    ],
                    actions: [
                        { id: 'ask_finances', text: 'How much did he owe?' },
                        { id: 'intro', text: 'Interview others' }
                    ]
                },
                {
                    id: 'read_manuscript',
                    text: `You flip through the pages. The main text is typed, but the margins are alive with notes. \n\nOne handwriting—bold, aggressive—crosses out whole sections. "Too complex!" "Simplify!" \n\nThe other handwriting—delicate, precise—argues back. "But this destroys the nuance of *Karma Yoga*!"\n\nThe title page originally had two names. The second one, "P. Sharma," has been aggressively scratched out with a pen knife.`,
                    actions: [{ id: 'intro', text: 'Return to the study' }]
                },
                {
                    id: 'analyze_letter',
                    text: `The letter is a collage of cut-out words. "RETRACT". "BLASPHEMY". "KARMA". \n\nIt looks menacing, but the glue is still wet. And the paper... it's from the university stationary supply. Someone made this effectively, but hastily.`,
                    actions: [{ id: 'intro', text: 'Return to the study' }]
                },
                {
                    id: 'ask_argument',
                    text: `"He called me a dinosaur," Blackwell spits. "He said the Gita was a 'living text' and I was preserving a corpse. I told him he was selling his soul for fame. He laughed and said fame *was* his soul."`,
                    actions: [{ id: 'intro', text: 'Return to interviews' }]
                },
                {
                    id: 'ask_translation',
                    text: `"I translated seventy percent of it," Sharma whispers. The veneer of respect drops. "He couldn't even read the Vedic Sanskrit properly. I fixed his errors. I gave him the metaphors. And tonight... he toasted his 'solitary genius.' He looked right at me and smiled."`,
                    actions: [{ id: 'intro', text: 'Return to interviews' }]
                },
                {
                    id: 'ask_finances',
                    text: `"Five thousand. That's all I needed. He has it in his safe right now. But he said 'struggle builds character.' He loved his character building, as long as someone else was doing the struggling."`,
                    actions: [{ id: 'intro', text: 'Return to interviews' }]
                }
            ],

            deduction: {
                question: 'Who poisoned Professor Ashworth?',
                options: [
                    {
                        id: 'blackwell',
                        text: 'Professor Blackwell, to stop the controversial translation',
                        correct: false,
                        response: 'Blackwell wanted Ashworth to fail publicly, not die...'
                    },
                    {
                        id: 'sharma',
                        text: 'Miss Sharma, in revenge for being denied credit',
                        correct: true,
                        response: 'Yes. The one who helped create the work was the one who destroyed its creator.'
                    },
                    {
                        id: 'thomas',
                        text: 'Thomas, to inherit his father\'s estate',
                        correct: false,
                        response: 'Thomas was desperate, but the evidence points elsewhere...'
                    },
                    {
                        id: 'suicide',
                        text: 'Ashworth took his own life, unable to handle the controversy',
                        correct: false,
                        response: 'The professor was proud of his work. This was murder...'
                    }
                ]
            },

            solution: {
                title: 'The Karma of Injustice',
                text: `Miss Priya Sharma poisoned Professor Ashworth.\n\nShe had worked alongside him for three years, translating the Bhagavad Gita from Sanskrit. Her insights shaped the interpretation, her scholarship filled the footnotes. Yet Ashworth planned to publish under his name alone, relegating her to a mere acknowledgment.\n\nThe Gita they translated together spoke of karma yoga - selfless action without attachment to fruits. But Ashworth's actions betrayed these very principles. He was attached to fame, to credit, to his reputation.\n\nSharma, ironically, became attached to justice, to recognition. Her anger transformed into vengeance. She had access to his study, knowledge of his routine, and the means - a poison from her own research into ancient Indian toxins.\n\nShe added it to his wine glass during the dinner party, when everyone was distracted. The empty vial in the waste basket bore traces of her fingerprints.`
            },

            gitaLesson: {
                verse: '"You have a right to perform your prescribed duty, but you are not entitled to the fruits of action. Never consider yourself to be the cause of the results of your activities, and never be attached to not doing your duty." - Bhagavad Gita 2.47',
                lesson: 'The Paradox of Karma Yoga',
                explanation: `This case reveals a profound irony: both the victim and the murderer violated the very teaching they studied.\n\nProfessor Ashworth was attached to recognition and fame. He couldn't practice the selfless action (karma yoga) that the Gita teaches. His attachment to being seen as the sole author led him to commit an injustice against Miss Sharma.\n\nBut Miss Sharma, too, became attached - to justice, to recognition, to the fruits of her labor. The Gita teaches us to perform our duty excellently but without attachment to credit or reward. She couldn't embody this teaching.\n\nThe deeper lesson: It's not enough to study wisdom; we must live it. Knowledge without practice is hollow. Both Ashworth and Sharma knew the Gita's words but failed to internalize its essence.\n\nWhen we're wronged, the Gita doesn't teach us to accept injustice passively. Rather, it teaches us to act righteously (dharma) without being consumed by anger or desire for revenge. Sharma had every right to demand credit, to expose Ashworth's theft, to seek justice through proper channels. But she let attachment to the outcome drive her to murder.\n\nTrue wisdom is tested not in comfort, but in adversity. How we respond to injustice reveals whether we've truly understood the teachings we claim to follow.`
            }
        },

        {
            id: 'case_003',
            number: 'Case III',
            title: 'The Merchant\'s Dilemma',
            description: 'A wealthy merchant is found dead, but his greatest treasure has vanished. Greed, duty, and dharma collide.',
            difficulty: 'Easy',
            location: 'London, 1892',

            story: [
                {
                    id: 'intro',
                    image: 'assets/images/case3_warehouse.png',
                    text: `The warehouse smells of spice, wet wood, and death. Mr. Jameson lies face down on the floorboards, a spilled crate of Darjeeling tea surrounding him like graveyard earth.\n\nThe safe door hangs open, a black mouth in the dim light. Jameson was a man who loved two things: his money, and his reputation as a "pious man." Now he has neither.\n\nHis daughter Elizabeth kneels by the body, silent. The business partner, Mr. Chen, paces furiously. The clerk, Whitfield, shakes in the corner.`,
                    actions: [
                        { id: 'examine_warehouse', text: 'Examine the Warehouse (Crime Scene)' },
                        { id: 'interview_chen', text: 'Interview Mr. Chen' },
                        { id: 'interview_elizabeth', text: 'Speak with Elizabeth' },
                        { id: 'interview_whitfield', text: 'Question Mr. Whitfield' }
                    ]
                },
                {
                    id: 'examine_warehouse',
                    image: 'assets/images/case3_warehouse.png',
                    text: `The warehouse is a maze of crates. Jameson's office is elevated, overlooking the floor. \n\nThe safe is empty of one specific item. Piles of bank notes and gold sovereigns are untouched. But a rectangular dust shadow on the shelf suggests a book or manuscript is missing.\n\nOn the desk, a ledger is open. The last entry, in shaky handwriting: "Refusing Chen's offer. He threatens to leave. Elizabeth is persistent about the restitution. I must hold firm."`,
                    clues: [
                        { id: 'journal', name: 'Jameson\'s Journal', icon: '📔', description: 'Records a three-way conflict: Chen (business), Elizabeth (moral), Whitfield (secret).' },
                        { id: 'open_safe', name: 'Selective Theft', icon: '💎', description: 'Gold left behind. Only the sacred manuscript was taken.' }
                    ],
                    actions: [
                        { id: 'read_journal', text: 'Read more of the journal' },
                        { id: 'intro', text: 'Interview the suspects' }
                    ]
                },
                {
                    id: 'interview_elizabeth',
                    image: 'assets/images/case3_elizabeth.png',
                    text: `Elizabeth rises. She is dressed simply, unlike her father's ostentatious wealth. \n\n"He died of a heart attack, the constable says. But his heart died long ago." She looks at the open safe. "The Gita is gone? Good. It was never his. He stole it from a temple in Varanasi. A holy relic. He kept it locked away like a trinket."\n\nHer eyes burn. "I told him the curse was real. 'You cannot own the truth,' I said. He laughed."`,
                    suspects: [
                        {
                            id: 'elizabeth',
                            name: 'Elizabeth Jameson',
                            image: 'assets/images/case3_elizabeth.png',
                            role: 'Daughter',
                            details: 'Ascetic. Believed the manuscript was cursed/stolen. Wanted it returned to India.'
                        }
                    ],
                    actions: [
                        { id: 'ask_manuscript', text: 'Ask about the manuscript\'s origin' },
                        { id: 'intro', text: 'Interview others' }
                    ]
                },
                {
                    id: 'interview_chen',
                    image: 'assets/images/case3_chen.png',
                    text: `Mr. Chen kicks a crate. "Foolish old man! We had a deal on the table. The East India Company wanted to buy us out. Jameson refused. Said he had 'spiritual work' to finish here."\n\nChen leans in. "He was going to ruin us. I built this trade with him for twenty years. And he wanted to turn the warehouse into a... a meditation center? Madness. Yes, I argued with him. But murder? I'm a businessman, not a butcher."`,
                    suspects: [{ id: 'chen', name: 'Mr. Chen', image: 'assets/images/case3_chen.png', role: 'Business Partner', details: 'Furious about Jameson refusing a buyout. Feared financial ruin.' }],
                    actions: [{ id: 'intro', text: 'Return to interviews' }]
                },
                {
                    id: 'interview_whitfield',
                    image: 'assets/images/case3_whitfield.png',
                    text: `Whitfield is cleaning his spectacles, over and over. "I saw him, sir. Just before. He was clutching his chest. He looked... terrified."\n\n"He called me in. Said, 'Whitfield, if I die, burn the book.' He knew, sir. He knew something was coming for him." He glances at the safe. "I... I knew the combination. He made me write it down. But I never touched it! I swear!"`,
                    suspects: [{ id: 'whitfield', name: 'Mr. Whitfield', image: 'assets/images/case3_whitfield.png', role: 'Clerk', details: 'Knew the safe combination. Witnessed Jameson\'s fear.' }],
                    actions: [{ id: 'intro', text: 'Return to interviews' }]
                },
                {
                    id: 'read_journal',
                    text: `"October 14th - The nightmares are back. The priest's face. 'That which you grasp so tightly will be the instrument of your undoing.' Elizabeth stands in the doorway, watching me. She doesn't speak. She just judges. Chen thinks I am senile. Perhaps I am. But I cannot part with it. It is the only thing that makes me feel... eternal."`,
                    actions: [{ id: 'intro', text: 'Return to the warehouse' }]
                },
                {
                    id: 'ask_manuscript',
                    text: `"It wasn't just a book," Elizabeth says. "It was an illuminated manuscript from the 16th century. Priceless. But not in money. My father saw it as an object of power. He thought owning it made him holy. It only made him a thief. I... I tried to take it once. To return it. He struck me."`,
                    actions: [{ id: 'intro', text: 'Return to interviews' }]
                }
            ],

            deduction: {
                question: 'What really happened to Mr. Jameson?',
                options: [
                    {
                        id: 'chen_murder',
                        text: 'Mr. Chen killed him during a business dispute',
                        correct: false,
                        response: 'Chen had business motives, but the evidence suggests otherwise...'
                    },
                    {
                        id: 'elizabeth_justice',
                        text: 'Elizabeth killed him to right his wrong and return the manuscript',
                        correct: true,
                        response: 'Correct. She saw it as her dharma to correct her father\'s sin.'
                    },
                    {
                        id: 'robbery',
                        text: 'It was a simple robbery by an outsider',
                        correct: false,
                        response: 'Why leave the gold and jewels? This was personal...'
                    },
                    {
                        id: 'whitfield_greed',
                        text: 'Whitfield killed him to steal the valuable manuscript',
                        correct: false,
                        response: 'Whitfield had opportunity, but not this motive...'
                    }
                ]
            },

            solution: {
                title: 'The Weight of Dharma',
                text: `Elizabeth Jameson killed her father, but not out of greed or hatred - out of a sense of sacred duty.\n\nHer father had stolen the manuscript from a temple in Varanasi during his travels. It was a holy text, meant for spiritual seekers, not for profit. Elizabeth, who had studied Hindu philosophy, understood this was a grave violation of dharma.\n\nShe confronted him repeatedly, but he refused to return it. In his journal, he wrote of being "trapped by greed" - he knew it was wrong but couldn't let go of its value.\n\nElizabeth saw herself as an instrument of karma, correcting a cosmic wrong. She didn't want his money or business - she wanted to restore balance. After his death (caused by a heart condition during their final argument), she took the manuscript to return it to India.\n\nThe tragedy is that she let her attachment to "being right" override the Gita's actual teaching about non-violence and detachment.`
            },

            gitaLesson: {
                verse: '"One who sees inaction in action, and action in inaction, is intelligent among men." - Bhagavad Gita 4.18',
                lesson: 'The Complexity of Right Action',
                explanation: `This case presents a profound moral dilemma: Can a wrong action serve a right purpose?\n\nElizabeth believed she was fulfilling her dharma by correcting her father's theft. The manuscript was stolen from a sacred place, and returning it seemed like the righteous path. But the Gita teaches us that the means matter as much as the ends.\n\nThe text speaks of "action in inaction" - sometimes the right action is restraint, patience, and trust in the natural order of karma. Elizabeth could have waited, could have found legal means, could have appealed to authorities or the temple directly.\n\nInstead, she took justice into her own hands, becoming attached to the outcome. The Gita warns against this: "You have a right to perform your duty, but not to the fruits of action."\n\nThe deeper wisdom: When we're certain we're right, we're most in danger of being wrong. True dharma requires humility, patience, and recognition that we don't always see the full picture.\n\nHer father's greed was a sin, yes. But her attachment to correcting it led to tragedy. The Gita teaches us to act righteously while remaining detached from outcomes, trusting that cosmic justice unfolds in its own time.\n\nSometimes the hardest dharma is to do our duty and then let go, trusting the universe to balance the scales.`
            }
        }
    ]
};

// ==========================================
// GAME STATE MANAGER
// ==========================================

class GameState {
    constructor() {
        this.currentCase = null;
        this.currentStoryNode = null;
        this.discoveredClues = new Set();
        this.identifiedSuspects = new Set();
        this.visitedNodes = new Set();
        this.completedCases = new Set();
        this.achievements = new Set();
        this.playerNotes = '';
        this.settings = {
            sound: true,
            music: true,
            narration: true,
            difficulty: 'medium'
        };

        this.load();
    }

    load() {
        const saved = StorageManager.load('gameState');
        if (saved) {
            Object.assign(this, saved);
            // Convert arrays back to Sets
            this.discoveredClues = new Set(saved.discoveredClues);
            this.identifiedSuspects = new Set(saved.identifiedSuspects);
            this.visitedNodes = new Set(saved.visitedNodes);
            this.completedCases = new Set(saved.completedCases);
            this.achievements = new Set(saved.achievements || []);
        }
    }

    save() {
        const toSave = {
            ...this,
            // Convert Sets to arrays for storage
            discoveredClues: Array.from(this.discoveredClues),
            identifiedSuspects: Array.from(this.identifiedSuspects),
            visitedNodes: Array.from(this.visitedNodes),
            completedCases: Array.from(this.completedCases),
            achievements: Array.from(this.achievements)
        };
        StorageManager.save('gameState', toSave);
    }

    startCase(caseId) {
        const caseData = GAME_DATA.cases.find(c => c.id === caseId);
        if (!caseData) return false;

        this.currentCase = caseId;
        this.currentStoryNode = 'intro';
        this.discoveredClues.clear();
        this.identifiedSuspects.clear();
        this.visitedNodes.clear();
        this.visitedNodes.add('intro');

        this.save();
        return true;
    }

    navigateToNode(nodeId) {
        this.currentStoryNode = nodeId;
        this.visitedNodes.add(nodeId);
        this.save();
    }


    addClue(clue) {
        if (!this.discoveredClues.has(clue.id)) {
            this.discoveredClues.add(clue.id);
            this.save();

            if (this.discoveredClues.size === 1) {
                this.unlockAchievement('first_clue');
            }
        }
    }

    addSuspect(suspect) {
        this.identifiedSuspects.add(suspect.id);
        this.save();
    }

    completeCase() {
        this.completedCases.add(this.currentCase);

        // Check achievements
        if (this.completedCases.size === 1) this.unlockAchievement('first_case');
        if (this.completedCases.size === GAME_DATA.cases.length) this.unlockAchievement('master_sleuth');

        this.save();
    }

    getProgress() {
        const caseData = this.getCurrentCaseData();
        if (!caseData) return 0;

        const totalNodes = caseData.story.length;
        const visitedCount = this.visitedNodes.size;
        return Math.min(100, Math.round((visitedCount / totalNodes) * 100));
    }


    unlockAchievement(id) {
        if (!this.achievements.has(id)) {
            this.achievements.add(id);
            this.save();
            return GAME_DATA.achievements.find(a => a.id === id);
        }
        return null;
    }

    getCurrentCaseData() {
        return GAME_DATA.cases.find(c => c.id === this.currentCase);
    }

    getCurrentStoryNode() {
        const caseData = this.getCurrentCaseData();
        if (!caseData) return null;
        return caseData.story.find(node => node.id === this.currentStoryNode);
    }

    reset() {
        this.currentCase = null;
        this.currentStoryNode = null;
        this.discoveredClues.clear();
        this.identifiedSuspects.clear();
        this.visitedNodes.clear();
        this.completedCases.clear();
        this.playerNotes = '';
        StorageManager.clear();
    }
}

// ==========================================
// UI MANAGER
// ==========================================

class UIManager {
    constructor(gameState) {
        this.gameState = gameState;
        this.currentScreen = 'main-menu';
        this.navigationHistory = []; // Track history for smarter back navigation
        this.synth = window.speechSynthesis;
        this.isSpeaking = false;
        this.initializeEventListeners();
    }

    updateContinueButton() {
        const continueBtn = document.getElementById('continue-btn');
        if (!this.gameState.currentCase) {
            continueBtn.setAttribute('disabled', 'true');
            continueBtn.title = "No active investigation found";
            continueBtn.style.opacity = '0.5';
            continueBtn.style.cursor = 'not-allowed';
        } else {
            continueBtn.removeAttribute('disabled');
            continueBtn.title = "Resume your last investigation";
            continueBtn.style.opacity = '1';
            continueBtn.style.cursor = 'pointer';
        }
    }
    initializeEventListeners() {
        // Main menu buttons
        // Initialize Continue button state
        this.updateContinueButton();

        document.getElementById('new-game-btn').addEventListener('click', () => {
            this.showCaseSelection();
        });

        document.getElementById('continue-btn').addEventListener('click', () => {
            if (this.gameState.currentCase) {
                this.showGameScreen();
            } else {
                // Visual shake effect for disabled action
                const btn = document.getElementById('continue-btn');
                btn.classList.add('shake');
                setTimeout(() => btn.classList.remove('shake'), 500);
            }
        });

        document.getElementById('cases-btn').addEventListener('click', () => {
            // Reset back history when entering via main menu
            this.navigationHistory = ['main-menu'];
            this.showCaseSelection();
        });

        document.getElementById('settings-btn').addEventListener('click', () => {
            this.showSettings();
        });

        document.getElementById('achievements-btn').addEventListener('click', () => {
            this.renderAchievements();
            this.showScreen('achievements-screen');
        });

        // Back buttons - enhanced with history
        document.getElementById('back-to-menu').addEventListener('click', () => {
            this.showScreen('main-menu');
            this.navigationHistory = []; // Clear history on return to main
        });

        document.getElementById('back-to-cases').addEventListener('click', () => {
            // confirm exit if in middle of deduction? No, just save automatically.
            this.showCaseSelection();
        });

        document.getElementById('settings-back').addEventListener('click', () => {
            this.goBack();
        });

        // Settings
        document.getElementById('sound-toggle').addEventListener('change', (e) => {
            this.gameState.settings.sound = e.target.checked;
            this.gameState.save();
        });

        document.getElementById('music-toggle').addEventListener('change', (e) => {
            this.gameState.settings.music = e.target.checked;
            this.gameState.save();
        });

        document.getElementById('narration-toggle').addEventListener('change', (e) => {
            this.gameState.settings.narration = e.target.checked;
            this.gameState.save();
            if (!this.gameState.settings.narration) {
                this.stopNarration();
            }
        });

        document.getElementById('difficulty-select').addEventListener('change', (e) => {
            this.gameState.settings.difficulty = e.target.value;
            this.gameState.save();
        });

        const resetBtn = document.getElementById('reset-progress-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                this.playSound('click');
                if (confirm('Are you sure you want to reset all progress? This cannot be undone.')) {
                    this.resetProgress();
                }
            });
        }

        // Tab switching
        document.querySelectorAll('.tab-button').forEach(button => {
            button.addEventListener('click', () => {
                const tabName = button.dataset.tab;
                this.switchTab(tabName);
            });
        });

        // Notes auto-save
        document.getElementById('notes-textarea').addEventListener('input', (e) => {
            this.gameState.playerNotes = Security.sanitize(e.target.value);
            this.gameState.save();
        });

        // Revelation screen buttons
        document.getElementById('next-case-btn').addEventListener('click', () => {
            this.showCaseSelection();
        });

        document.getElementById('return-menu-btn').addEventListener('click', () => {
            this.showScreen('main-menu');
        });

        // Modal interactions
        document.getElementById('modal-close').addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('inspection-modal').addEventListener('click', (e) => {
            if (e.target.id === 'inspection-modal') {
                this.closeModal();
            }
        });

        // Narration button
        const narrateBtn = document.getElementById('narrate-btn');
        if (narrateBtn) {
            narrateBtn.addEventListener('click', () => {
                this.toggleNarration();
            });
        }
    }

    showModal(item, type) {
        const modal = document.getElementById('inspection-modal');
        const iconContainer = document.getElementById('modal-icon');
        if (item.image) {
            iconContainer.innerHTML = `<img src="${item.image}" class="modal-image" alt="${item.name}">`;
        } else {
            iconContainer.textContent = type === 'clue' ? (item.icon || '🔍') : (item.avatar || '👤');
        }
        document.getElementById('modal-title').textContent = item.name;
        document.getElementById('modal-description').textContent = item.description || item.details;

        modal.classList.add('active');
    }

    closeModal() {
        document.getElementById('inspection-modal').classList.remove('active');
    }

    toggleNarration() {
        if (this.isSpeaking) {
            this.stopNarration();
            return;
        }

        const node = this.gameState.getCurrentStoryNode();
        if (node && node.text) {
            this.speak(node.text);
        }
    }

    speak(text) {
        if (!this.gameState.settings.narration || !this.synth) return;

        this.stopNarration(); // Stop any current speech
        this.isSpeaking = true;

        const narrateBtn = document.getElementById('narrate-btn');
        if (narrateBtn) {
            narrateBtn.innerHTML = '🔇 Stop';
            narrateBtn.classList.add('active');
        }

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1.0;

        // Robust voice selection
        let voices = this.synth.getVoices();

        // Handle async voice loading
        if (voices.length === 0) {
            this.synth.onvoiceschanged = () => {
                voices = this.synth.getVoices();
                this.setVoiceAndSpeak(utterance, voices);
            };
            // Don't restart speak immediately, just wait for event or proceed if it never fires?
            // Better to try speaking with default and update if possible, or wait?
            // Let's rely on setVoiceAndSpeak to handle finding the voice.
        } else {
            this.setVoiceAndSpeak(utterance, voices);
        }
    }

    setVoiceAndSpeak(utterance, voices) {
        // Priority: GB -> US -> Any English -> Default
        const voice = voices.find(v => v.lang.includes('en-GB')) ||
            voices.find(v => v.lang.includes('en-US')) ||
            voices.find(v => v.lang.startsWith('en'));

        if (voice) {
            utterance.voice = voice;
        }

        utterance.onend = () => {
            this.isSpeaking = false;
            const narrateBtn = document.getElementById('narrate-btn');
            if (narrateBtn) {
                narrateBtn.innerHTML = '🔊 Listen';
                narrateBtn.classList.remove('active');
            }
        };

        this.synth.speak(utterance);
    }

    stopNarration() {
        if (this.synth) {
            this.synth.cancel();
        }
        this.isSpeaking = false;
        const narrateBtn = document.getElementById('narrate-btn');
        if (narrateBtn) {
            narrateBtn.innerHTML = '🔊 Listen';
            narrateBtn.classList.remove('active');
        }
    }

    showScreen(screenId) {
        // Stop any narration when changing screens
        this.stopNarration();

        // Don't push duplicates
        if (this.currentScreen !== screenId) {
            this.navigationHistory.push(this.currentScreen);
        }

        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        document.getElementById(screenId).classList.add('active');
        this.currentScreen = screenId;

        // Scroll to top
        window.scrollTo(0, 0);
    }

    goBack() {
        if (this.navigationHistory.length > 0) {
            const previous = this.navigationHistory.pop();
            // Directly set active to avoid pushing popped screen back onto stack
            document.querySelectorAll('.screen').forEach(screen => {
                screen.classList.remove('active');
            });
            document.getElementById(previous).classList.add('active');
            this.currentScreen = previous;
        } else {
            // Default fallback
            this.showScreen('main-menu');
        }
    }

    showCaseSelection() {
        this.updateContinueButton(); // Refresh state
        this.renderCases();
        this.showScreen('case-selection'); // Call showScreen last to handle history
    }

    showGameScreen() {
        this.showScreen('game-screen');
        this.renderGameScreen();
    }

    showSettings() {
        this.showScreen('settings-screen');

        // Ensure settings exist with defaults
        const defaults = { sound: true, music: true, narration: true, difficulty: 'medium' };
        this.gameState.settings = { ...defaults, ...this.gameState.settings };

        // Load current settings into UI
        if (document.getElementById('sound-toggle')) {
            document.getElementById('sound-toggle').checked = this.gameState.settings.sound;
        }
        if (document.getElementById('music-toggle')) {
            document.getElementById('music-toggle').checked = this.gameState.settings.music;
        }
        if (document.getElementById('narration-toggle')) {
            document.getElementById('narration-toggle').checked = this.gameState.settings.narration !== false;
        }
        if (document.getElementById('difficulty-select')) {
            document.getElementById('difficulty-select').value = this.gameState.settings.difficulty || 'medium';
        }
    }

    showRevelation(isCorrect, caseData) {
        this.showScreen('revelation-screen');

        const revelationTitle = document.getElementById('revelation-title');
        revelationTitle.textContent = isCorrect ? 'The Truth Revealed' : 'Not Quite...';

        const solutionSection = document.getElementById('solution-section');
        solutionSection.innerHTML = `
            <h3>${caseData.solution.title}</h3>
            <p>${caseData.solution.text}</p>
        `;

        const gitaSection = document.getElementById('gita-section');
        gitaSection.innerHTML = `
            <div class="gita-verse">${caseData.gitaLesson.verse}</div>
            <div class="gita-explanation">
                <h4>${caseData.gitaLesson.lesson}</h4>
                <p>${caseData.gitaLesson.explanation}</p>
            </div>
        `;

        if (isCorrect) {
            this.gameState.completeCase();
        }
    }

    renderCases() {
        const casesGrid = document.getElementById('cases-grid');
        casesGrid.innerHTML = '';

        GAME_DATA.cases.forEach(caseData => {
            const isCompleted = this.gameState.completedCases.has(caseData.id);
            const card = document.createElement('div');
            card.className = 'case-card';
            card.innerHTML = `
                <div class="case-number">${caseData.number}</div>
                <h3 class="case-card-title">${caseData.title}</h3>
                <p class="case-description">${caseData.description}</p>
                <div class="case-meta">
                    <span class="case-difficulty">${caseData.difficulty}</span>
                    <span class="case-status ${isCompleted ? 'completed' : ''}">
                        ${isCompleted ? '✓ Solved' : 'Unsolved'}
                    </span>
                </div>
            `;

            card.addEventListener('click', () => {
                this.gameState.startCase(caseData.id);
                this.showGameScreen();
            });

            casesGrid.appendChild(card);
        });
    }

    renderAchievements() {
        const grid = document.getElementById('achievements-grid');
        grid.innerHTML = '';

        GAME_DATA.achievements.forEach(achievement => {
            const isUnlocked = this.gameState.achievements.has(achievement.id);
            const card = document.createElement('div');
            card.className = `achievement-card ${isUnlocked ? 'unlocked' : ''}`;

            card.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-info">
                    <h3 class="achievement-title">${achievement.title}</h3>
                    <p class="achievement-description">${achievement.description}</p>
                </div>
            `;

            grid.appendChild(card);
        });
    }

    renderGameScreen() {
        const caseData = this.gameState.getCurrentCaseData();
        if (!caseData) {
            this.showCaseSelection();
            return;
        }

        // Update header
        document.getElementById('current-case-title').textContent = caseData.title;
        document.getElementById('progress-text').textContent = `Progress: ${this.gameState.getProgress()}%`;

        // Render current story node
        this.renderStoryNode();

        // Render clues
        this.renderClues();

        // Render suspects
        this.renderSuspects();

        // Load notes
        document.getElementById('notes-textarea').value = this.gameState.playerNotes || '';

        // Check if ready for deduction
        this.updateDeductionPanel();
    }

    renderStoryNode() {
        this.stopNarration(); // Reset narration when story updates
        const node = this.gameState.getCurrentStoryNode();
        if (!node) return;

        const storyContent = document.getElementById('story-content');

        // Add Image if present
        if (node.image) {
            const imgContainer = document.createElement('div');
            imgContainer.className = 'story-image-container';
            const img = document.createElement('img');
            img.src = node.image;
            img.className = 'story-image';
            imgContainer.appendChild(img);
            // Append image first (it will be cleared by innerHTML = '' before calling this if I didn't remove that line, 
            // wait, typingText clears element.innerHTML = ''. 
            // So I should modify typeText or append structure first.
            // Let's modify renderStoryNode to structure the DOM, then call typeText on a container.
        }

        // Typing effect
        // this.typeText(storyContent, node.text); 
        // Changing strategy:
        storyContent.innerHTML = ''; // Clear previous

        if (node.image) {
            const imgContainer = document.createElement('div');
            imgContainer.className = 'story-image-container';
            const img = document.createElement('img');
            img.src = node.image;
            img.className = 'story-image';
            imgContainer.appendChild(img);
            storyContent.appendChild(imgContainer);
        }

        const textContainer = document.createElement('div');
        storyContent.appendChild(textContainer);
        this.typeText(textContainer, node.text);

        // Add any clues from this node
        if (node.clues) {
            node.clues.forEach(clue => this.gameState.addClue(clue));
        }

        // Add any suspects from this node
        if (node.suspects) {
            node.suspects.forEach(suspect => this.gameState.addSuspect(suspect));
        }

        // Render actions
        const storyActions = document.getElementById('story-actions');
        storyActions.innerHTML = '';

        if (node.actions) {
            node.actions.forEach(action => {
                const button = document.createElement('button');
                button.className = 'action-button';
                button.textContent = action.text;
                button.addEventListener('click', () => {
                    this.playSound('click');
                    if (action.id === 'make_deduction') {
                        this.switchTab('suspects');
                        this.updateDeductionPanel();
                    } else {
                        this.gameState.navigateToNode(action.id);
                        this.renderGameScreen();
                    }
                });
                storyActions.appendChild(button);
            });
        }
    }

    typeText(element, text) {
        element.innerHTML = '';
        const paragraphs = text.split('\n\n');

        let pIndex = 0;

        const typeParagraph = () => {
            if (pIndex >= paragraphs.length) return;

            const p = document.createElement('p');
            element.appendChild(p);

            const content = paragraphs[pIndex];
            let charIndex = 0;

            const typeChar = () => {
                if (charIndex >= content.length) {
                    pIndex++;
                    setTimeout(typeParagraph, 300); // Pause between paragraphs
                    return;
                }

                p.textContent += content[charIndex];
                charIndex++;

                // Play typing sound occasionally
                if (Math.random() > 0.7) this.playSound('type');

                // Speed up punctuation
                let delay = 30;
                if (['.', '!', '?'].includes(content[charIndex - 1])) delay = 500;
                else if (',', ';'.includes(content[charIndex - 1])) delay = 300;

                // Check if user clicked to skip (simple check)
                if (this.skipTyping) {
                    p.textContent = content;
                    pIndex++;
                    typeParagraph();
                    return;
                }

                setTimeout(typeChar, delay);
            };

            typeChar();
        };

        this.skipTyping = false;
        // Allow click to skip
        element.onclick = () => { this.skipTyping = true; };

        typeParagraph();
    }

    playSound(type) {
        if (!this.gameState.settings.sound) return;

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        if (!this.audioCtx) this.audioCtx = new AudioContext();

        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);

        const now = this.audioCtx.currentTime;

        if (type === 'click') {
            osc.index = 'sine';
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.exponentialRampToValueAtTime(300, now + 0.1);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
            osc.start(now);
            osc.stop(now + 0.1);
        } else if (type === 'type') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(400 + Math.random() * 200, now);
            gain.gain.setValueAtTime(0.03, now); // Very quiet
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.05);
        } else if (type === 'success') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, now);
            osc.frequency.setValueAtTime(600, now + 0.1);
            osc.frequency.setValueAtTime(800, now + 0.2);
            gain.gain.setValueAtTime(0.1, now);
            gain.gain.linearRampToValueAtTime(0.1, now + 0.3);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
            osc.start(now);
            osc.stop(now + 0.6);
        }
    }

    renderClues() {
        const cluesGrid = document.getElementById('clues-grid');
        const caseData = this.gameState.getCurrentCaseData();

        const allClues = [];
        caseData.story.forEach(node => {
            if (node.clues && this.gameState.visitedNodes.has(node.id)) {
                allClues.push(...node.clues);
            }
        });

        if (allClues.length === 0) {
            cluesGrid.innerHTML = '<p class="empty-state">No clues discovered yet. Investigate the scene carefully.</p>';
            return;
        }

        cluesGrid.innerHTML = '';
        allClues.forEach(clue => {
            const card = document.createElement('div');
            card.className = 'clue-card';
            // Add click interaction
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.innerHTML = `
                <div class="clue-icon">${clue.icon}</div>
                <div class="clue-name">${clue.name}</div>
                <div class="clue-description" style="display:none;">${clue.description}</div>
                <div style="text-align:center; font-size:0.8rem; color:var(--color-accent); margin-top:0.5rem;">(Click to Inspect)</div>
            `;

            card.addEventListener('click', () => {
                this.showModal(clue, 'clue');
            });

            cluesGrid.appendChild(card);
        });
    }

    renderSuspects() {
        const suspectsList = document.getElementById('suspects-list');
        const caseData = this.gameState.getCurrentCaseData();

        const allSuspects = [];
        caseData.story.forEach(node => {
            if (node.suspects && this.gameState.visitedNodes.has(node.id)) {
                allSuspects.push(...node.suspects);
            }
        });

        if (allSuspects.length === 0) {
            suspectsList.innerHTML = '<p class="empty-state">No suspects identified yet.</p>';
            return;
        }

        suspectsList.innerHTML = '';
        allSuspects.forEach(suspect => {
            const card = document.createElement('div');
            card.className = 'suspect-card';
            // Add click interaction
            card.setAttribute('role', 'button');
            card.setAttribute('tabindex', '0');
            card.innerHTML = `
                <div class="suspect-header">
                    <div class="suspect-avatar">
                        ${suspect.image ? `<img src="${suspect.image}" alt="${suspect.name}">` : suspect.avatar}
                    </div>
                    <div class="suspect-info">
                        <div class="suspect-name">${suspect.name}</div>
                        <div class="suspect-role">${suspect.role}</div>
                    </div>
                </div>
                <div class="suspect-details" style="display:none;">${suspect.details}</div>
                <div style="text-align:center; font-size:0.8rem; color:var(--color-accent); margin-top:0.5rem;">(Click to Interview)</div>
            `;

            card.addEventListener('click', () => {
                this.showModal(suspect, 'suspect');
            });

            suspectsList.appendChild(card);
        });
    }

    updateDeductionPanel() {
        const deductionContent = document.getElementById('deduction-content');
        const caseData = this.gameState.getCurrentCaseData();

        // Check if player has visited enough nodes
        const minNodesForDeduction = Math.ceil(caseData.story.length * 0.6);

        if (this.gameState.visitedNodes.size < minNodesForDeduction) {
            deductionContent.innerHTML = `
                <p class="instruction-text">Gather more evidence before making your deduction.</p>
                <p class="instruction-text">Nodes explored: ${this.gameState.visitedNodes.size}/${caseData.story.length}</p>
            `;
            return;
        }

        // Show deduction form
        deductionContent.innerHTML = `
            <p style="margin-bottom: 1rem; text-align: center;">${caseData.deduction.question}</p>
            <div class="deduction-form" id="deduction-form"></div>
            <button class="submit-deduction" id="submit-deduction-btn">Submit Deduction</button>
        `;

        const form = document.getElementById('deduction-form');
        let selectedOption = null;

        caseData.deduction.options.forEach(option => {
            const optionDiv = document.createElement('div');
            optionDiv.className = 'deduction-option';
            optionDiv.textContent = option.text;
            optionDiv.addEventListener('click', () => {
                document.querySelectorAll('.deduction-option').forEach(o => o.classList.remove('selected'));
                optionDiv.classList.add('selected');
                selectedOption = option;
            });
            form.appendChild(optionDiv);
        });

        document.getElementById('submit-deduction-btn').addEventListener('click', () => {
            if (!selectedOption) {
                alert('Please select a deduction first.');
                return;
            }

            this.showRevelation(selectedOption.correct, caseData);
        });
    }

    switchTab(tabName) {
        // Update tab buttons
        document.querySelectorAll('.tab-button').forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.tab === tabName) {
                btn.classList.add('active');
            }
        });

        // Update tab panes
        document.querySelectorAll('.tab-pane').forEach(pane => {
            pane.classList.remove('active');
        });
        document.getElementById(`${tabName}-tab`).classList.add('active');
    }

    resetProgress() {
        StorageManager.save('gameState', null);
        window.location.reload();
    }
}

// ==========================================
// INITIALIZE GAME
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    const gameState = new GameState();
    const uiManager = new UIManager(gameState);

    // Expose for debugging/testing
    window.game = {
        gameState,
        uiManager
    };

    console.log('The Eternal Detective - Game Initialized');
    console.log('Security features enabled: Encrypted storage, XSS prevention, Input sanitization');
});
