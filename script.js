  const quizLinks = {
            'Anti-asthmatic Drugs': 'therap-2/quiz/asthma_quiz.html',
            'Anti-asthmatic Drugs': 'therap-2/quiz/asthma_quiz.html',
            'Anti-asthmatic Drugs': 'therap-2/quiz/asthma_quiz.html',
            'Drugs used in the Treatment of TB': 'therap-2/quiz/TB_quiz.html',
            'Drugs used to Treat Common Cold': 'therap-2/quiz/common_cold_quiz.html',
            'Drugs acting on Cough': 'therap-2/quiz/cough_quiz.html',
            'Use of Steroids in Respiratory Disorders': 'therap-2/quiz/antifugal_quiz.html',
            'Anti-fungal': 'therap-2/quiz/antifugal_quiz.html',
        
            'Nucleotide Metabolism': 'biochem-3rd-year/nucleotide-quiz.html',
            'Renal Function, Anatomy and Blood Flow': 'physio3/quiz/renal-functional-quiz.html',
            'Mechanism of Urine Formation': 'physio3/quiz/urine-formation-quiz.html',
            'Concentration, Dilution and Acidification': 'physio3/quiz/conc-quiz.html',
        }

        // ---- NEW: MULTIPLE QUIZZES PER TOPIC ----
        const quizData = {
            'Antiretroviral': [
                { title: 'Past Paper Collection', url: 'med-quiz/anesthetics.html' },
            ],
            'Anti-fungal drugs': [
                { title: 'Past Paper Collection', url: 'med-quiz/antifungal.html' },
            ],
            'anesthetic drugs': [
                { title: 'Past Paper Collection', url: 'med-quiz/anesthetics.html' },
            ],
            
            'Amino Acids': [
                { title: 'Past Paper Collection', url: 'med-quiz/amino-acids.html' },
            ],
            'Peptides': [
                { title: 'Past Paper Collection', url: 'med-quiz/proteins-peptides.html' },
            ],
            'Plasma Proteins': [
                { title: 'Past Paper Collection', url: 'med-quiz/plasma-pro.html' },
            ],
            'Introduction to Endocrine System': [
                { title: 'Past Paper Collection', url: 'med-quiz/intro-endocrine.html' },
            ],
            'Pelvic Osteology': [
                { title: 'ToToZ Quiz', url: 'med-quiz/pelvic-bone.html' },
            ],
            'Pelvic Musculature': [
                { title: 'ToToZ Quiz', url: 'med-quiz/pelvic-muscle.html' },
            ],
            'Pelvic Neurovasculature': [
                { title: 'ToToZ Quiz', url: 'med-quiz/pelvic-neuro.html' },
            ],
            
            
            'Thyroid drugs': [
                { title: 'ToToZ Quiz', url: 'med-quiz/thyroid.html' },
            ],
            'Adrenal steroids and related drugs': [
                { title: 'ToToZ Quiz', url: 'med-quiz/steroids.html' },
            ],
            'Anti-Gout drugs': [
                { title: 'ToToZ Quiz', url: 'med-quiz/gout.html' },
            ],
            
            'Glycogen metabolism': [
                { title: 'ToToZ Quiz', url: 'med-quiz/glycogen.html' },
            ],
            'Stomach': [
                { title: 'ToToZ Quiz', url: 'med-quiz/stomach.html' },
            ],
            'GIT Histology': [
                { title: 'ToToZ Quiz', url: 'med-quiz/git-hist.html' },
            ],
            'Liver & Gall Bladder': [
                { title: 'ToToZ Quiz', url: 'med-quiz/liver.html' },
            ],
            'Rectum And Anal Canal': [
                { title: 'ToToZ Quiz', url: 'med-quiz/rectum.html' },
            ],
            'Anterior Abdominal Wall': [
                { title: 'ToToZ Quiz', url: 'med-quiz/abdominal-wall.html' },
            ],

            'Carbohydrate metabolism: Glycolysis': [
                { title: 'ToToZ Quiz', url: 'med-quiz/glycolysis.html' },
            ], 
            'Pentose phosphate pathway': [
                { title: 'ToToZ Quiz', url: 'med-quiz/hmp.html' },
            ],
            'Lower Limb Osteology': [
                { title: 'ToToZ Quiz', url: 'med-quiz/lower-limb-bones.html' },
            ],
            'Thigh': [
                { title: 'ToToZ Quiz', url: 'med-quiz/thigh.html' },
            ],
            'Leg': [
                { title: 'ToToZ Quiz', url: 'med-quiz/leg-quiz.html' },
            ],
            'Foot': [
                { title: 'ToToZ Quiz', url: 'med-quiz/foot-quiz.html' },
            ],
            'Lower Limb Neurovasculature': [
                { title: 'ToToZ Quiz', url: 'med-quiz/lower-limb-neuro.html' },
            ],
            'drugs used in epilepsy': [
                { title: 'Past Paper Collections Quiz', url: 'med-quiz/sedetive-epilepsy.html' },
            ],
            'Introduction to Pathology': [
                { title: 'Past Paper Collections Quiz', url: 'med-quiz/intro-pathology.html' },
            ],
            'Cell Injury and Cell Death': [
                { title: 'Past Paper Collections Quiz', url: 'med-quiz/cell-injury.html' },
            ],
            'Upper limb Neurovasculature': [
                { title: 'Past Paper Collections Quiz', url: 'med-quiz/upperlimb-neuro.html' },
            ],
            'Biological Oxidation: ETC & oxidative phosphorylation': [
                { title: 'Past Paper Collections Quiz', url: 'med-quiz/etc.html' },
            ],
            'Overview of metabolism (metabolic pathways)': [
                { title: 'Past Paper Collections Quiz', url: 'med-quiz/intro-metabolism.html' },
            ],
            'Carbohydrate metabolism: Galactose and Fructose': [
                { title: 'Past Paper Collections Quiz', url: 'med-quiz/fructose-galactose-quiz.html' },
            ],

            'Peptides': [
                { title: 'Random Questions Quiz', url: 'med-quiz/peptides-quiz.html' },
            ],

            'Introduction to Bacteriology': [
                { title: 'Past Paper Quiz', url: 'med-quiz/bacteriology-quiz.html' },
                { title: 'Random Questions Quiz', url: 'med-quiz/bacteriology2-quiz.html' },
            ],

            'Amino Acids': [
                { title: 'Past Paper Quiz', url: 'biochem2-quiz.html' },
            ],
            
            'Introduction to Physiology': [
                { title: 'ToToZ MCQ & SAQ', url: 'med-quiz/intro-physio-quiz.html' },
            ], 
            'Cells and its Components': [
                { title: 'ToToZ MCQ & SAQ', url: 'med-quiz/cells-comp-quiz.html' },
            ], 
            'Histological Techniques': [
                { title: 'ToToZ MCQ & SAQ', url: 'med-quiz/intro-hist-quiz.html' },
            ],
            'Epithelial Tissue': [
                { title: 'ToToZ MCQ & SAQ', url: 'med-quiz/epithelial-quiz.html' },
            ],
            'Synapse': [
                { title: 'Synapse Quiz', url: 'synapse.html' },
            ],
             'Skeletal Muscle Tissue': [
                 { title: 'Skeletal Muscle Quiz', url: 'GH.html' },
             ],
              'Body Fluids': [
                { title: 'Body Fluids Quiz', url: 'Fluid.html' },
            ],
             'Smooth Muscle': [
                { title: 'Smooth Muscle Quiz', url: 'smooth.html' },
            ],
             'Membrane Transport': [
                { title: 'Membrane Transport Quiz', url: 'membrane.html' },
            ],
             'Growth Hormone': [
                { title: 'Growth Hormone Quiz', url: 'GH.html' },
            ],
            'Thyroid Gland': [
                { title: 'Thyroid Gland Quiz', url: 'thyroid.html' },
            ],
             'ADH': [
                { title: 'ADH Quiz', url: 'ADH.html' },
            ],

            // 2nd year therapeutics

            'Anti-asthmatic Drugs': [
                { title: 'Test Set up', url: 'therap-2/quiz/asthma_quiz.html' },
                { title: 'Flashcards', url: '' },
            ],
            'Drugs used in the Treatment of TB': [
                { title: 'Test Set up', url: 'therap-2/quiz/TB_quiz.html' },
                { title: 'Flashcards', url: '' },
            ],
            'Drugs used to Treat Common Cold': [
                { title: 'Test Set up', url: 'therap-2/quiz/common_cold_quiz.html' },
                { title: 'Flashcards', url: '' },
            ],
            'Anti-Emetic Drugs': [
                { title: 'Flashcards', url: 'anti-emetic-FC.html' },
            ],
            'Drugs used in Angina Treatment': [
                { title: 'Flashcards', url: 'Anti-Anginal-FC.html' },
            ],
            'Anti-arrhythmic Drugs': [
                { title: 'Flashcards', url: 'anti-arrhytmic-FC.html' },
            ],
            'Drugs used in the treatment of Hyperlipidemia': [
                { title: 'Flashcards', url: 'dyslipidemia-FC.html' },
            ],
            'Drugs used in the Treatment of TB': [
                { title: 'Flashcards', url: 'TB-FC.html' },
            ],
            'Drugs acting on Cough': [
                { title: 'Test Set up', url: 'therap-2/quiz/cough_quiz.html' },
            ],
            'Use of Steroids in Respiratory Disorders': [
                { title: 'Test Set up', url: 'therap-2/quiz/antifugal_quiz.html' },
                { title: 'Flashcards', url: '' },
            ],
            'Anti-fungal': [
                { title: 'Test Set up', url: 'therap-2/quiz/antifugal_quiz.html' },
                { title: 'Flashcards', url: '' },
            ],

            'Nucleotide Metabolism': [
                { title: 'Quiz 1 – Nucleotide Synthesis', url: 'biochem-3rd-year/nucleotide-quiz.html' },
                { title: 'Quiz 2 – Degradation & Salvage Pathways', url: 'biochem-3rd-year/nucleotide-quiz2.html' }
            ],
            'Renal Function, Anatomy and Blood Flow': [
                { title: 'Quiz 1 – Renal Anatomy & Blood Flow', url: 'physio3/quiz/renal-functional-quiz.html' },
                { title: 'Quiz 2 – Renal Autoregulation', url: 'physio3/quiz/renal-autoregulation-quiz.html' }
            ],
            'Head Osteology': [
                { title: 'Quiz 1', url: 'anatomy3/quiz/osteology-quiz1.html' },
                { title: 'Quiz 2', url: 'anatomy3/quiz/osteology-quiz2.html' }
            ],
            'Peripheral Nervous System': [
                { title: 'Quiz 1', url: 'anatomy3/quiz/peripheral-quiz.html' },
            ],
            'Central Nervous System': [
                { title: 'Cerebellar Quiz', url: 'anatomy3/quiz/cerebellum-quiz.html' },
                { title: 'Reticular & Limbic System', url: 'anatomy3/quiz/reticular-quiz.html' },
            ]
        };

        const pdfLinks = {

            '2026 Biochem 2 Tutorial Sheet Test Solution': 'tutorial.html',
            '2026 Biochem 2 Test 2': 'test2-biochem.html',
            '2026 Biochem 2 Test 1': 'test1-biochem.html',
            
            
            '2019 MBS240 lab_science Test 1': 'https://drive.google.com/file/d/1MNeNjpglepUzIU7cW6lfv4O1FxP0x5fD/view?usp=drive_link',
            '2022 MBS240 Lab science Test 1': 'https://drive.google.com/file/d/1-17fEBWENvN75BKNbQPOwDQaYGgg3IAF/view?usp=drive_link',
            '2023 MBS240 lab science Test 1': 'https://drive.google.com/file/d/15vlSBQD-iW9OD9NLqjHr4PRApIVx_-RD/view?usp=drive_link',
            '2024 MBS240 Lab Science Test 1': 'https://drive.google.com/file/d/1L4pc_m8nte-26VaD2S5GnHWk5U_5Hws5/view?usp=drive_link',
            '2025 MBS240 Lab Science Test 1': 'https://drive.google.com/file/d/1nrdmaacV8ncPcqmpUxO40TslTdCBaMwO/view?usp=drive_link',
            
            '2022 MBS240 Lab Science Test 2': 'https://drive.google.com/file/d/1xB499u5q-9eeGYpIQW6Arm02Q0_0YqVX/view?usp=drive_link',
            '2023 MBS240 Lab science Test 2': 'https://drive.google.com/file/d/1H1LKL4mLhZLoqQb9OKnv6SddpYcVKlwY/view?usp=drive_link',
            '2024 MBS240 Lab science Test 2': 'https://drive.google.com/file/d/1B3b-o8n6YrBePYkydY9rHsBFViwD9Hot/view?usp=drive_link',
            '2025 MBS240 Lab Science Test 2': 'https://drive.google.com/file/d/1xXxZZBxaalhGv4wdtm6xsInoOngYFj-z/view?usp=drive_link',
            
            '2016 MBS240 Lab Science Test 3': 'https://drive.google.com/file/d/1PJPfMtBF-3Rwk1-yYw0fKxyjL8gZ94A7/view?usp=drive_link',
            '2017 MBS240 Lab Science Test 3': 'https://drive.google.com/file/d/1oTgB-nBzeUSqMSbTSkbPVK8jgWJ91V_i/view?usp=drive_link',
            '2021 MBS240 Lab Science Test 3': 'https://drive.google.com/file/d/1c3hGKiaIlJ2HgDQbWcCxXGOImiCm1YJo/view?usp=drive_link',
            
            '2022 MBS240 Lab Science Sessional': 'https://drive.google.com/file/d/1BegCBUmUK1GVYOvPVh4BMhTs-dVUQ24m/view?usp=drive_link',
            '2023 MBS240 Lab Science Sessional': 'https://drive.google.com/file/d/1JX5tlZBWSOqNWi0XE_WOxYUL96rfDAuN/view?usp=drive_link',
            '2025 MBS240 Lab Science sessional': 'https://drive.google.com/file/d/1FephBccvjukEmDsPi-VRTHbsfaS1HXNB/view?usp=drive_link',
            '': '',
            '': '',

            
            '2026 Therapeutics Test 1 2nd Year': 'https://drive.google.com/file/d/1EHWphGFV42hsYdg4tTisnbgpicvO9j7h/view?usp=drivesdk',
            '2026 Therapeutics Test 2 2nd Year': 'https://drive.google.com/file/d/1hbYVe_-Rn4AllYynswHM3WB_nGXm-QhB/view?usp=drivesdk',
            '2026 Therapeutics Test 3 2nd Year': 'https://drive.google.com/file/d/1yV54AeY62aHJge7rmIi3onlnqYHeRIep/view?usp=drivesdk',

            'Surgery Sessional Paper 1': 'https://drive.google.com/file/d/1I2V-zRdByTtFC8rF-tCJWp_1oFr3Dc0z/view?usp=drive_link',
            'Surgery Scenarios JC': 'https://drive.google.com/file/d/1DBdXAOB8yFCOauhxeZ1OtpRuCalR-YFH/view?usp=drive_link',
            '2025 Surgery Sessional Paper 2': 'https://drive.google.com/file/d/1GCgv2GZHj9z0Q7YByiW2xlawmG4i7I-l/view?usp=drive_link',
            '2024 Surgery Sessional Paper 1': 'https://drive.google.com/file/d/1JmxP3k5fhzGJjNXFs2BplSX9ScHRFbpt/view?usp=drive_link',
            '2024 Surgery Sessional Paper 2': 'https://drive.google.com/file/d/1e7VK-SyVyYFRTO2TxCmKn6wWZMVFyM5R/view?usp=drive_link',
            'Another 2024 Surgery Sessional Paper 1': 'https://drive.google.com/file/d/1KkWmZFehaMN998lVKpfhgczfmNVAh7RG/view?usp=drive_link',

            '2026 Test 2 Anatomy': 'https://drive.google.com/file/d/1v0LKjsU32Cu9050TMNml-pfWWf_1Lqf1/view?usp=drivesdk',
            '2023 Test 2 Anatomy': 'https://drive.google.com/file/d/11h7VkF0PDpQgzQ_Oqd_UQISMUHUPJQB0/view?usp=drivesdk',
            '2021 Test 2 Anatomy': 'https://drive.google.com/file/d/1QS1lRJLsuM4Dqr6A67EMiiDY9ze53VJq/view?usp=drivesdk',
            '2022 Test 2 Anatomy Marking key': 'https://drive.google.com/file/d/1-8GZece_p2E4MEIydpPeOc_7oBypJfSn/view?usp=drivesdk',


            // Biomed 2 Past Papers
            'Test 1 Biochem Biomed 2': 'https://drive.google.com/file/d/YOUR_BIOMED2_TEST1_LINK/view?usp=drive_link',
            'Biomed 2 Biochemistry Test 1': 'https://drive.google.com/file/d/YOUR_BIOMED2_TEST1_LINK2/view?usp=drive_link',
            '2024 Biomed 2 Biochem Test 1': 'https://drive.google.com/file/d/YOUR_BIOMED2_2024_TEST1_LINK/view?usp=drive_link',
            '2025 Biomed 2 Biochem Test 1': 'https://drive.google.com/file/d/YOUR_BIOMED2_2025_TEST1_LINK/view?usp=drive_link',

            // Biomed 3 Past Papers
            'Biomed 3 Biochemistry Test 1': 'https://drive.google.com/file/d/YOUR_BIOMED3_TEST1_LINK/view?usp=drive_link',
            '2023 Biomed 3 Biochem Test 1': 'https://drive.google.com/file/d/YOUR_BIOMED3_2023_TEST1_LINK/view?usp=drive_link',
            '2024 Biomed 3 Biochem Test 1': 'https://drive.google.com/file/d/YOUR_BIOMED3_2024_TEST1_LINK/view?usp=drive_link',
            '2025 Biomed 3 Biochem Test 1': 'https://drive.google.com/file/d/YOUR_BIOMED3_2025_TEST1_LINK/view?usp=drive_link',

            '2020 OBGY Test 1 answered': 'https://drive.google.com/file/d/1ln1jh4yKPZi7x7NKk_9m0xFNG6qUACSk/view?usp=drivesdk',
            '2020 OCTOBER GROUP 3 OBGYN Test': 'https://drive.google.com/file/d/1bSAWKSTKJdH1D0TR_L4UuxUEmDmVWO7s/view?usp=drivesdk',
            '2020 Revision Test answered': 'https://docs.google.com/presentation/d/17jIY3RO9XXg_ULt2cUQhfN63mjBP1m5t/edit?usp=drivesdk&ouid=110700472908024825820&rtpof=true&sd=true',
            '2020 Term 1 Test OBGY answered': 'https://drive.google.com/file/d/159X3RYTNhknM2exlljWQREYLkn0iW6W1/view?usp=drivesdk',
            '2021 sessional OBS MARKING KEY Test 1': 'https://drive.google.com/file/d/14lQuxPKqhPRP4koCYYlDqX4MyAeCvj9T/view?usp=drivesdk',
            '2021 sessional OBS MARKING KEY Test 2': 'https://drive.google.com/file/d/1sKfpmTQBt1R1VrQlKVwIhsemAeCdWZFy/view?usp=drivesdk',
            '2021 to 2025 Tests Dr. Chikunyu': 'https://drive.google.com/file/d/1VAVy0VWZtUGtVpqMZ5G_Qgv59palX-k5/view?usp=drivesdk',
            '2022 Answered Test OBGY': 'https://drive.google.com/file/d/15C7w9boWpEekjxJFN4O_Bddzai2Bqo2h/view?usp=drivesdk',
            '2022 OBGYN SESSIONAL MARKING KEY 1': 'https://drive.google.com/file/d/1IokoooFf1CeSUP8K4swXtvv_AesktKTm/view?usp=drivesdk',
            '2022 OBGYN SESSIONAL MARKING KEY 2': 'https://drive.google.com/file/d/1mw34Ca9NpZIOHTJYKnpgGCqZ70pZxVHV/view?usp=drivesdk',
            '2022 OBGYN SESSIONAL MARKING KEY 3': 'https://drive.google.com/file/d/1oSLvDd__UH35uOQ2XoASO_OjXqNC1bmS/view?usp=drivesdk',
            '2022 Sessional OBGY': 'https://drive.google.com/file/d/1IBguzwPSZgkFaLpVTskwTQgHmveNgGzH/view?usp=drivesdk',
            'OBGY 510 OSCE 2022 answered': 'https://drive.google.com/file/d/1K7CWAIU2KPNjLoXCzJh3cCUhyt3MJ362/view?usp=drivesdk',
            '2023 Answers OBGY Test 2': 'https://drive.google.com/file/d/1T8gFAk5xtuccRxeCQQIemIOSLA7Pgb7U/view?usp=drivesdk',
            '2023 OBGY Test': 'https://drive.google.com/file/d/1Qwj3HInzcCTmw_D0APba_tq5aqm2-p7l/view?usp=drivesdk',
            '2023 Sesional OBGY': 'https://drive.google.com/file/d/1l5PiCTXpLpcAbIK7vHU4UHMiH-W9lPLJ/view?usp=drivesdk',
            '2023 SESSIONAL WRITTEN IN MARKING KEY': 'https://drive.google.com/file/d/1XPSiK_u-buDE_JvnmZ8OjFpRia5tv-Q0/view?usp=drivesdk',
            '2023 SESSIONAL': 'https://drive.google.com/file/d/10dxGjCMdapaxjgSaGUdEayqRPgwxrizh/view?usp=drivesdk',
            '2023 Term 2 Test Answers OBGY': 'https://drive.google.com/file/d/1AL9iv7brxn6PIt63wpxF051jD7thJEU2/view?usp=drivesdk',
            '2023 Term 2 Test OBGY': 'https://drive.google.com/file/d/1ARTDWCeY0EPz2WTGAzDKRdMMH2AWgOYi/view?usp=drivesdk',
            '2023 Term 2 Test OBGY 2': 'https://drive.google.com/file/d/1zy8ovyH5WS9TKvA0gFyxOoJGRM6SW84h/view?usp=drivesdk',
            'obs & gyn 2023 Sessional': 'https://drive.google.com/file/d/1VO6tRdWGjtfFW5vA1NGCIkRfbQZRoXKA/view?usp=drivesdk',
            'OBSTETRICS SESSIONAL 2023 WRITTEN': 'https://drive.google.com/file/d/19AzczXQZd5wPeSXiuCq8f38ukjJIoeSb/view?usp=drivesdk',
            '2024 5th Year Sessional': 'https://drive.google.com/file/d/1VUc_b3FCPtzJOuEwdSlnEWQs8WjRij51/view?usp=drivesdk',
            '2024 GYNAE Test PAPER 2': 'https://drive.google.com/file/d/1DCCQNEc79IvVvJkePhkxBT1k8nguD3cM/view?usp=drivesdk',
            '2024 OBSTETRICS SESSIONAL answered': 'https://drive.google.com/file/d/1LQtUDU1a_s-oKPPwmPdvQkEcX_X22u-4/view?usp=drivesdk',
            '2024 OBSTETRICS SESSIONAL': 'https://drive.google.com/file/d/1d0DXcSOtvyZfr-YtfYVxwbiMbAl96MEZ/view?usp=drivesdk',
            '2024 Sessional OBGY': 'https://drive.google.com/file/d/1cXp9NvSItc0FzpaTltMnATq4bpMubcCA/view?usp=drivesdk',
            '2024 Sessional OBGY 2': 'https://drive.google.com/file/d/1LvOPBY5YB_d4HzeFAlVFXwpJrj_hynr4/view?usp=drivesdk',
            '2024 Sessional OBS': 'https://drive.google.com/file/d/1b3sVixYX9TGS8UrxzACkdK_ZG-dHLS5j/view?usp=drivesdk',
            '2024 Sessional OBS 2': 'https://drive.google.com/file/d/1cXp9NvSItc0FzpaTltMnATq4bpMubcCA/view?usp=drivesdk',
            '2024 Sessional Paper 1 Obs': 'https://drive.google.com/file/d/1U1kLcWsM9WwgdJGFRR29s2zl5X2XCalA/view?usp=drivesdk',
            '2024 Sessional Paper 1': 'https://drive.google.com/file/d/1pfm9cT7b709n34vWC3m7KdPnwvR4m9E2/view?usp=drivesdk',
            '2024 Term 1 Test OBGY': 'https://drive.google.com/file/d/1k7v_-n7391FU3oPr1Ol5p9BA5PfgAlLp/view?usp=drivesdk',
            '2024 Term 1 Test OBGYN MARKING KEY': 'https://drive.google.com/file/d/1FBDL637yr20QB4LbsMcN2UDNkesUEJIK/view?usp=drivesdk',
            '2024 Term 2 OBGYN MARKING KEY': 'https://drive.google.com/file/d/10Lte0CIXB7FHslJ_O6NuWlR-6Fxr8n8g/view?usp=drivesdk',
            '2024 Term 2 Test OBGYN MARKING KEY': 'https://drive.google.com/file/d/1k7v_-n7391FU3oPr1Ol5p9BA5PfgAlLp/view?usp=drivesdk',
            'GYNAECOLOGY SESSIONAL 2024 Test': 'https://drive.google.com/file/d/1mX2bjC5sfvJ3IQMmvjpaw5in9SLWpmEn/view?usp=drivesdk',
            'OBS PAPER 1 2024': '',
            'Term 1 Test OBGYN 2024 June MARKING KEY': 'https://drive.google.com/file/d/1lzlowTN6YHvttEb57Hj1zcK7qxC8M6BY/view?usp=drivesdk',
            '2025 Sessional GYN': 'https://drive.google.com/file/d/1lNDNmWRHRYi6LgViKPjgpUduNNL7Oyec/view?usp=drivesdk',
            '2025 Test 2': 'https://drive.google.com/file/d/1rgYkQM9aWotKhnWPwUhuUNmUXM0bCfmm/view?usp=drivesdk',
            'Sessional Paper 2 GYN 2025': 'https://drive.google.com/file/d/10L1_aJ1gqTx-RgoXtJd_eduWgXzzwxEL/view?usp=drivesdk',
            'ANSWERED FOURTH YEAR CLINICAL Test': 'https://drive.google.com/file/d/1yBBKcZ_ryQGb-WnBRL3nIYgFb0R6Ljrb/view?usp=drivesdk',
            'Answers (QUESTIONS) OBGY T 2 Test': 'https://drive.google.com/file/d/1m0LshWI5sKFgemtWlBQiHzaq4auI5gMx/view?usp=drivesdk',
            'KITWE TEST': 'https://drive.google.com/file/d/1RAxubtkccn1CNao0YPxkcNNRbGNtN_zJ/view?usp=drivesdk',
            'MK_OBGY_OSCE_HOLY_GRAIL': 'https://drive.google.com/file/d/1uWl4SKT8mvv-AOLwmkhaBiRDfFEElWig/view?usp=drivesdk',
            'OBGY MCQ Test': 'https://drive.google.com/file/d/1UBMC2Ds6F-g1bRQ62vvVU5OdLk3hb9nE/view?usp=drivesdk',
            'OBGY P1 MCQ Test': 'https://drive.google.com/file/d/1Iyq7nl0Sznie3HWl-4Ewd6YeyHS4HvCx/view?usp=drivesdk',
            'OBGYN Group D Term 2 End of Rotation Test': 'https://drive.google.com/file/d/1xulacx6xJA7YkrOjIQt7yEa19dg_okB4/view?usp=drivesdk',
            'Obs and GYN term 2 Test': 'https://drive.google.com/file/d/1yJjaw4N5xzR-xKh4Ni8N5iXLJSOURHiX/view?usp=drivesdk',
            'OSCE DATA MUST GO THROUGH Test': '',
            'Term 2 Test OBGY': '',
            '2019 Pathology2 Test 1': 'https://drive.google.com/file/d/1DgKVncj-dwGcygQJwGotUqtMs9eTmjQV/view?usp=drivesdk',
            '2023 Pathology2 Test 1': 'https://drive.google.com/file/d/1QMIVF8Qd_C8lYuVQeWkBNNsmPJu2pPrK/view?usp=drivesdk',
            '2024 Pathology2 Test 1': 'https://drive.google.com/file/d/1okdfvIsjO4j5Pu33lFimHYwlc2AQ15ks/view?usp=drivesdk',
            '2022 TERM 2 PATHOLOGY2': 'https://drive.google.com/file/d/1ognHfzuX1PLBqqhjC_3kraK8RIagws0s/view?usp=drivesdk',
            '2023 Pathology2 test 2': 'https://drive.google.com/file/d/1F07dqIb0kYOFMZCPcUfUhOudSof7VqOl/view?usp=drivesdk',
            '2024 pathology2 test 2': 'https://drive.google.com/file/d/1aj0w1rvDQIuqvUv29ujfhL_xdC2fCdHY/view?usp=drivesdk',
            '2025 Pathology2 T2': 'https://drive.google.com/file/d/1blCIO1FuXM72Z7eu7AijnYZZ4-rd_1fP/view?usp=drivesdk',
            '2023 pathology2 test 3': 'https://drive.google.com/file/d/194Ngm2niiYOvPpu3MZsknGEyhl7d1LMo/view?usp=drivesdk',
            '2024 Pathology2 Test 3': 'https://drive.google.com/file/d/1iSDbj-5x9my1mY3sjFP8RwfjeLN3BjsJ/view?usp=drivesdk',
            '2024 pathology2 sessional': 'https://drive.google.com/file/d/12uYzQoFEi11Mcb96iHyG7EX592Gl3bmD/view?usp=drivesdk',
            '2025 pathology2 sessional': 'https://drive.google.com/file/d/15D2mODWDl5ZrQ8LNBNDeiINmOfJnwVvJ/view?usp=drivesdk',
            'Test 1 Biochem': 'https://214toto.github.io/myclass/MBS-230-B/biochem-test-1.html',
            'Test 2 Biochem': 'https://214toto.github.io/myclass/MBS-230-B/biochem-test-2.html',
            '2018 3rd year physiology test 1': 'https://drive.google.com/file/d/1lDKDMsJxvYaYrx_uB9HJQCMb0MJFDboT/view?usp=drive_link',
            '2019 3rd year Physiology test 1': 'https://drive.google.com/file/d/1ZPSmHEtPBcWPmGrJofCRa5wdGMSOtQ48/view?usp=drive_link',
            '2021 3rd year test 1 physiology': 'https://drive.google.com/file/d/1IztbHlksHzYd7_Av-piaQDVepL_fjKp0/view?usp=drive_link',
            '2021 3rd year TEST 1 REDEMPTION 3rd Yr': 'https://drive.google.com/file/d/1qt_gX8yGM5o9OxY4rnVOIDvAfqW3hC3_/view?usp=drive_link',
            '2022 3rd year Physiology Term 1 3rd Yr': 'https://drive.google.com/file/d/1I_uc4EX9fquCbQBb1NdkCyn5KtUErKCW/view?usp=drive_link',
            '2023 3rd year Physiology Test 1 ✅': 'https://drive.google.com/file/d/1aHSIzqna0mmMIwU9juCoaA9ADSIpQs4O/view?usp=drive_link',
            '2025 3rd year physiology test 1 ✅': 'https://drive.google.com/file/d/1vAW2bTNcB3fEL9GM0i1b9toNoXXFYcDJ/view?usp=drive_link',
            '2026 3rd year Physiology test 1 ✅': 'https://drive.google.com/file/d/14WwlKg862lXg9S5T1cFBz25hNf6xReYm/view?usp=drive_link',
            '2021 3rd year physiology t2': 'https://drive.google.com/file/d/1GMjUehHtUuoeu4efMSfBJw7uIZUZvnqK/view?usp=drive_link',
            '2021 3rd year Year 3 Physiology Test 2': 'https://drive.google.com/file/d/1s8tOXIiXDTxGTQToLyrMsnkYsgVDCJNl/view?usp=drive_link',
            '2022 3rd year Physiology Test 2 - Biomed': 'https://drive.google.com/file/d/1XaukDpMlZosOxQ1tZ4ybaWt_Cf33ZX3O/view?usp=drive_link',
            '2022 3rd year Physiology Test 2 ✅': 'https://drive.google.com/file/d/1pLhHz9iF5B8TzfV30PAeBkY_4UXkCL-j/view?usp=drive_link',
            '2023 3rd year physiology test 3 ✅': 'https://drive.google.com/file/d/1bTCKqgI9fFWeSJJNVHxFYb8a39xi0d-e/view?usp=drive_link',
            'Physiology Test 2': 'https://drive.google.com/file/d/1qY-Wk0XGhaxbF9d-ib9nwHYHh2gaF6Fl/view?usp=drive_link',
            '2020 3rd year test 3 physiology': 'https://drive.google.com/file/d/15o_bDo4H8TtEVXdy70NBXESEJlIliX2b/view?usp=drive_link',
            '2022 3rd year physiology test 3 ✅': 'https://drive.google.com/file/d/1MbWXBjzX4tdZB8fbH-wG53SoerGxaE4z/view?usp=drive_link',
            '2024 3rd year Physiology test 3 ✅': 'https://drive.google.com/file/d/1Y1xv9KCcMrlXlokuUcDKZ8q9851EUcJo/view?usp=drive_link',
            '2025 3rd year physiology test 3 ✅': 'https://drive.google.com/file/d/1-Oa4Imc0p8FR3DY7pL-kt9rIxlwxaFJs/view?usp=drive_link',
            '2026 3rd year physiology test 3 ✅': 'https://drive.google.com/file/d/1zNZFkuoS0QwMvyEsNcF2ff7vY3drVmAx/view?usp=drivesdk',
            'Physiology Test 3 2023 3rd year': 'https://drive.google.com/file/d/14dJ-8H1SyoZ8iErN2DBnkCatSn1Csl0X/view?usp=drive_link',
            '2018 Anatomy test 1': 'https://drive.google.com/file/d/1u0b2sRl1Qfrp_yhZmYv1u4Ap3M0sqX1T/view?usp=drive_link',
            '2023 ANATOMY TEST 1': 'https://drive.google.com/file/d/1St4nfvaVN7fqK2Dq2ev4vwH8E9l8PnhJ/view?usp=drive_link',
            '2023 Anatomy test1 DK': 'https://drive.google.com/file/d/17anOoCBgr0Q3ErWnf426sBp4j_p6O9D2/view?usp=drive_link',
            '2025 Anatomy Test 1 ✅': 'https://drive.google.com/file/d/12yk5EaO98ytINApyqi7Nr82UDO4-9H74/view?usp=drive_link',
            '2026 Anatomy Test 1 Redemption': 'https://drive.google.com/file/d/1SsdosuCIErF67FKutGY8bpyfTIHPswXZ/view?usp=drive_link',
            'Anatomy Test': 'https://drive.google.com/file/d/1ydDPdsMkqHp566kvP68WHWa7l_fSx-e1/view?usp=drive_link',
            '2025 test 2 anatomy': 'https://drive.google.com/file/d/1Us9sh-BAvUkp4hHG5dmTUIteLvUF4MYc/view?usp=drive_link',
            '2026 Anatomy Test 2 Redemption': 'https://drive.google.com/file/d/1WKQCXRxvaVAdCdmUPVVfN5_fjDrLN3-V/view?usp=drive_link',
            '2026 Anatomy Test 2 ✅': 'https://drive.google.com/file/d/1jkyNdmMygZjTbKPMIwpb9WX2BbZfZFvN/view?usp=drivesdk',
            '2026 Anatomy Test 3 ✅': 'https://drive.google.com/file/d/1NHRdWeHZwAvIzrumveFCYXeI4ThPkcId/view?usp=drive_link',
            'anatomy test 3 2025 ✅': 'https://drive.google.com/file/d/1zjJwS6_DLUQvu-f7jSyZjwOqz7tjK9qx/view?usp=drive_link',
            '2017 Test 2 Physiology': 'https://drive.google.com/file/d/1GFOSByODYrScm0jH0rFDsNX849Wj7bRw/view?usp=drivesdk', 
            '2021 Test 1 Physiology': 'https://drive.google.com/file/d/1UpDV_2qcmIe4O5CyzqaMME2OqPduzwKJ/view?usp=drivesdk', 
            '2022 Test 1 Physiology': 'https://drive.google.com/file/d/1CxZ8AoS0G25xzevv9ZxB5Tnb2-9DutJY/view?usp=drivesdk', 
            '2023 Test 1 Physiology': 'https://drive.google.com/file/d/1DeQ8B5WC_bb2Rgg466qlSPxiklcUZidp/view?usp=drivesdk', 
            '2024 physiology test 1': 'https://drive.google.com/file/d/1uxWtkXJbg15m70WBB8QhKeQiOWUOUybz/view?usp=drivesdk', 
            '2025 physiology test 1': 'https://drive.google.com/file/d/1Sif84A8678zePeJuXDqLOc73i9gP7s5u/view?usp=drivesdk', 
            '2026 Physiology test 1': 'https://drive.google.com/file/d/1VYZBBOZhmsW_AoDUZNKDn7Ihgzmv-Qwk/view?usp=drivesdk', 
            'PHYSIOLOGY TEST 1 PAPER': 'https://drive.google.com/file/d/1aVtnVtra2B1nAbQx-5nvEzWl-kcDP0Qf/view?usp=drivesdk', 
            '2017 physiology Test 2': 'https://drive.google.com/file/d/1CbN5Uw8YVbwbowBP5mHLJOWDXV-x66hC/view?usp=drivesdk', 
            '2019 PHYSIOLOGY PAPER test': 'https://drive.google.com/file/d/1I8T32auwKYbkW0S02Y96GZEQMf2zdlIw/view?usp=drivesdk', 
            '2022 Physiology test 2': 'https://drive.google.com/file/d/11_7t1G6x8xAiFeFKhVYVFO_ld7tqIDPG/view?usp=drivesdk', 
            '2024 PHYSIOLOGY Test 2': 'https://drive.google.com/file/d/1hdZ-qIyyONFF0Pjvh7H9LcoGrRZ-rDAK/view?usp=drivesdk', 
            '2025 physiology test 2': 'https://drive.google.com/file/d/14KN_LOb21ipfD33MjRs7SdaXs4ecnf1k/view?usp=drivesdk', 
            '2026 physiology test 2': 'https://drive.google.com/file/d/1Oiro3Jy4khDS-SxyOfpOIDaxRD_nhmjT/view?usp=drivesdk', 
            '2017 Test 1 Physiology': 'https://drive.google.com/file/d/1i0eiqtdd_weFix3yVQ9SI06YwBTVfND3/view?usp=drivesdk', 
            '2022 physiology test 3': 'https://drive.google.com/file/d/1HAYPJ-jYR8MbLaSz4dGuXOS7BpgKcMxJ/view?usp=drivesdk', 
            '2024 Physiology test 3': 'https://drive.google.com/file/d/1l9eBCCDqlpdC5tRlLXqrBsU15vh-nMSJ/view?usp=drivesdk', 
            '2025 physiology test 3': 'https://drive.google.com/file/d/1NsHrLqBhzoDFK5RJJyEbxq8yhtyH59XO/view?usp=drivesdk', 
            '2019 sessional Deferred physiology ✅️': 'https://drive.google.com/file/d/1mi5OXXOP4zm9pEeY2ybk7hjDrxE0yb_e/view?usp=drivesdk', 
            '2019 sessional Physiology ✅️': 'https://drive.google.com/file/d/1ZEux_ex0wjh7-2tsH_-_6DUcpoti0Pam/view?usp=drivesdk', 
            '2020 Sup Physiology sessional ✅️': 'https://drive.google.com/file/d/10MFg5ns899Ycj6vweydlBxakVoF41N3u/view?usp=drivesdk', 
            '2021 Physiology seasonal sessional ✅️': 'https://drive.google.com/file/d/1D2L9Ogtx2OPe7qZVnbbjFlUkmCoTrfS6/view?usp=drivesdk', 
            '2022 Sup Physiology sessional ✅️': 'https://drive.google.com/file/d/1WRzia3H12Eic2-i1SaZ3muF3jBHbVd4G/view?usp=drivesdk', 
            '2023 physiology sessional ✅️': 'https://drive.google.com/file/d/1OH4JfZCiUkBXCMrE5Pn8qYP8Wr7Uyyt5/view?usp=drivesdk', 
            '2025 physiology sessional ✅️': 'https://drive.google.com/file/d/1Ahp8aePXvIdBURTjyqXE-eLp_8JUvggK/view?usp=drivesdk', 
            '2017 4th Year Test 2 End of Term': 'https://drive.google.com/file/d/1pP47kqbEm4qp6kfBqqW0xijvG6sIUwHO/view?usp=drive_link',
            '2018 4th Year Test 2 End of Term': 'https://drive.google.com/file/d/1GRACSQPRyUw8-mwWFbjY_t0FeNao3ORJ/view?usp=drive_link',
            '2018 4th year Test Paper 1': 'https://drive.google.com/file/d/1pVPdhfR0Sl7tUtgRUKwb8mCI7zBy3wDa/view?usp=drive_link',
            '2022 IMED PS Test': 'https://drive.google.com/file/d/1w_u9_o7zWQpriper6nY2R9IEjYrVyltV/view?usp=drive_link',
            '2023 Imed Academic year Test': 'https://drive.google.com/file/d/1y5DXsIPZkfo6VK06KR2pDXJpU-zKZVb6/view?usp=drive_link',
            '2024 4TH END OF TERM Test': 'https://drive.google.com/file/d/1waHOgfPKy838Du2ysy4TzcBEVF4fJjoD/view?usp=drive_link',
            '2024 imed term 3 Test': 'https://drive.google.com/file/d/1sw5kJdQHqYYlB9YrBOWYbuLdjqoHV0QO/view?usp=drive_link',
            '2024 TEST 2 PAPER 1 DR NKOLE': 'https://drive.google.com/file/d/16gV3qp0gNPgefSYQDINw4oCwo7WdcsAf/view?usp=drive_link',
            '2025 Test paper 1 Term 4': 'https://drive.google.com/file/d/1K_D0T133YOEXYNr01tFP3yzuDIi9Depx/view?usp=drive_link',
            '2025 Test paper 2 Term 4': 'https://drive.google.com/file/d/1t-W8o2LudW14bq9e3lh4klzPxr6yN9vH/view?usp=drive_link',
            '2026 Test imed term 1': 'https://drive.google.com/file/d/1wunj4eJrnnTtx0qIRBHK54ANo_ccES2c/view?usp=drive_link',
            '2026 Test imed term 2': 'https://drive.google.com/file/d/16PmyiI59kcSmbeXF2kLtXpJIy8ta_HLq/view?usp=drive_link',
            '2018 PAPER 1 Test 6TH YEAR Marksoud': 'https://drive.google.com/file/d/1x99N5R3gak7kndZP7yeq7Deuh3CO33Cb/view?usp=drive_link',
            '2021 IMED SESSIONAL': 'https://drive.google.com/file/d/1dZ52jeCND0edoPRJuqkNZd6eDBSLPGZD/view?usp=drive_link',
            '2022 sessional IMED-MCS-600-P-1': 'https://drive.google.com/file/d/1VKDHSZrfbe-4EFYwPtoO4J1bgasbyqfJ/view?usp=drive_link',
            '2022 sessional IMED-MCS-600-P-2': 'https://drive.google.com/file/d/1z9v5tlZVHiHkhZzVSLTqWKAqAHUx8mrp/view?usp=drive_link',
            '2023 imed Test p2 term 1': 'https://drive.google.com/file/d/123BgMLigpXN8TvU95B4qvWRRvwoKesZO/view?usp=drive_link',
            '2023 Test MCS-600-T2-P2': 'https://drive.google.com/file/d/1-naFv_DqDIoVSqQHuICJYxTlkYsdqeAH/view?usp=drive_link',
            '2023 Test t4 imed': 'https://drive.google.com/file/d/1ld73OkkzUJykU35hmevQqGkU5KH5dwk2/view?usp=drive_link',
            '2016 Pathology3 Mid Term 1 Test': 'https://drive.google.com/file/d/16zUXuh7s3UQ-bconzH-7hXpGDtbWqMMU/view?usp=drivesdk',
            '2016 Pathology3 Test 1': 'https://drive.google.com/file/d/1xXGiwQswGeyzRDNj8HYffd-ZoiD2g57R/view?usp=drivesdk',
            '2017 Pathology3 Test 1': 'https://drive.google.com/file/d/1FGW2tKd2VjCIIjZA7ZoxFyn6gtonEas-/view?usp=drivesdk',
            '2018 Pathology3 Test 1': 'https://drive.google.com/file/d/13TEZt24aHby_xZlqPZzV8JZkXxRKEvZU/view?usp=drivesdk',
            '2019 PATHOLOGY3 TERM 1 (2)': 'https://drive.google.com/file/d/1Q7_noqR5O7K4McYZ8E5BUW430RFcbodd/view?usp=drivesdk',
            '2020 Pathology3 term 1': 'https://drive.google.com/file/d/1KDyl6GOTc2kQOOiwZ3T9ITQPV1qEnTs5/view?usp=drivesdk',
            '2022 pathology3 test 1 ✅': 'https://drive.google.com/file/d/1s3IJ-JV9pbM95AmUo675PIo5l9xW-E1q/view?usp=drivesdk',
            '2023 Pathology3 Test 1 3rd year ✅': 'https://drive.google.com/file/d/1XuY6xTu8hzpib7xuwOMN2rkaj_Xh73pS/view?usp=drivesdk',
            '2024 Pathology3 Test 1 ✅': 'https://drive.google.com/file/d/1_btRuO_1d7dsMjNp-lwcMrI3zwklHVy0/view?usp=drivesdk',
            'pathology3 test 1': 'https://drive.google.com/file/d/1ERPflvOwOoRf8kkYyHpBZfjN4qvZ3Nip/view?usp=drivesdk',
            'Pathos': 'https://drive.google.com/file/d/1dfbkUbl0hMGXtPnZ2nQOUlKYJIbnJuFy/view?usp=drivesdk',
            '2015,16 Pathology3 Test 2': 'https://drive.google.com/file/d/10_d0NqlGdWQqwHc0i--xA2fxbhZGInd2/view?usp=drivesdk',
            '2018 Pathology3 term 2 test': 'https://drive.google.com/file/d/1wbD8xP7R3sYnanCIvoV-cN3_C9hk6e-6/view?usp=drivesdk',
            '2018 Pathology3 Test 2': 'https://drive.google.com/file/d/11rSSP2TmfubBEN53RzXpmATUzSIEKBnY/view?usp=drivesdk',
            '2020 Pathology3 Test 2': 'https://drive.google.com/file/d/1JzPQkQ3dxtUp_u0SfqnBUwn7R7mDc6J4/view?usp=drivesdk',
            '2021 pathology3 T2': 'https://drive.google.com/file/d/1gGRp1kJmjtxf1KA3XwHHUWjGxH_L6vKg/view?usp=drivesdk',
            '2021 Pathology3 test 2 .pdf answered': 'https://drive.google.com/file/d/1cKNvw8o99lnVHSTyoq-L0NgfVvsA__hl/view?usp=drivesdk',
            '2021 Pathology3 test 2': 'https://drive.google.com/file/d/1bpcfNDmHfKjL-2U9eqMqgnjaiFzsURXa/view?usp=drivesdk',
            '2022 Term 2 Pathology3': 'https://drive.google.com/file/d/1VdlocccfFGY1h9HWXZzbWaE_rhV-VQer/view?usp=drivesdk',
            'Pathology CNS Revison Test': 'https://drive.google.com/file/d/1afzr2UNtFqRKKwvDhR7L6Q8T04NTBb2Y/view?usp=drive_link',
            'Pathology3 test 2': 'https://drive.google.com/file/d/1PMhc_bR4QldyWk09ouh43VqCwX82gOh2/view?usp=drivesdk',
            '2017 Pathology3 Mid Term 3': 'https://drive.google.com/file/d/1s1OtbRFCRElqvOWGt0wU3Lpiz5QFYfoU/view?usp=drive_link',
            '2017 Pathology3 Test 3': 'https://drive.google.com/file/d/1FmSUQNKMkoqVid48ulfJiZt1SRmHcc2v/view?usp=drive_link',
            '2019 Pathology3 Test 3': 'https://drive.google.com/file/d/1ynY2u6H5seBcgKueyp44HI3841laFHR3/view?usp=drive_link',
            '2021 PATHOLOGY3 TEST 3 - Copy (2).pdf answered': 'https://drive.google.com/file/d/1kDFfmkZ5RLZJ7CGC8SJpUm1o48xN5cuj/view?usp=drive_link',
            '2021 PATHOLOGY3 TEST 3': 'https://drive.google.com/file/d/19CuR0AxiLlaulgLS_8Pt9LsEb9S3D6ob/view?usp=drive_link',
            '2021-22 Term 3 - Pathology3': 'https://drive.google.com/file/d/1Tq7DPEv2QmY18jxuHapud8xnDqxFPmuo/view?usp=drive_link',
            '2017 Pathology3 Sessional': 'https://drive.google.com/file/d/13iOq2FPyWYjbdB5TD1hU7Bcs9reNv_AF/view?usp=drive_link',
            '2019 Pathology3 Term 3': '',
            '2020 Pathology3 Sessional': 'https://drive.google.com/file/d/1axX12KOeBph1zL33YeLcNBw9qqAi0kRg/view?usp=drive_link',
            '2021 Pathology3 Deferred Sessional': 'https://drive.google.com/file/d/1pzVoorTOg30czCSg__ZwIq9LfiCcjfaW/view?usp=drive_link',
            '2022 Pathology3 Sessional': 'https://drive.google.com/file/d/16dtNLbInxvvVdj5rWPbtmbz84mZN0d9d/view?usp=drive_link',
            'Pathology3 - Sessional 2021': 'https://drive.google.com/file/d/1Tj3uf-GgSCatC8DruRyc_yQr-chnsXa5/view?usp=drive_link',
            '2019 Test 3 Anatomy': 'https://drive.google.com/file/d/1TojEI5tWN2B41cWc89RyRKaxh9pVoUCY/view?usp=drive_link',
            '2021 Test 3 Anatomy': 'https://drive.google.com/file/d/1hNhJvvvTOQ7NwhKp6WgNGxciTaHEVDz3/view?usp=drive_link',
            '2022 Test 3 Anatomy': 'https://drive.google.com/file/d/1lTq5dzynIrzgbmHA_LfFWPpF3o18kM7v/view?usp=drive_link',
            '2023 Test 3 Anatomy': 'https://drive.google.com/file/d/1cNHyVBqC5nnIzdqnnGC-SgLrz3-kXpQa/view?usp=drive_link',
            'Anatomy Test 3': 'https://drive.google.com/file/d/19dTAgIrI7cW1G8h-X197ZYwLYlQXHe2o/view?usp=drive_link',
            '2016 Anatomy Sessional': 'https://drive.google.com/file/d/1zaDsyH1rJ__ePzbdeXjfGPPxh4FfCmnX/view?usp=drive_link',
            '2017 Anatomy Sessional': 'https://drive.google.com/file/d/1bbjEhULpwvu6P_dqASnZNZBFdWRHQEgQ/view?usp=drive_link',
            '2019 Anatomy Sessional': 'https://drive.google.com/file/d/1-76Tvej_c51aBkTiRmcDw9YQNjD6kjXH/view?usp=drive_link',
            '2019 Anatomy Sessional Sup': 'https://drive.google.com/file/d/1lm-IQDA6Sla1sp1rnoOG1zx8UbZk0M7C/view?usp=drive_link',
            '2020 Anatomy Sessional': 'https://drive.google.com/file/d/12WwyiqZ7QwxAqXP-xjeEj8nXDS1Kymu8/view?usp=drive_link',
            '2015 lab science test 1': 'https://drive.google.com/file/d/19zMmuuOpNKThNcEJcIVLbKOe3p_c8jNA/view?usp=drive_link',
            '2016 lab science test 1': '',
            '2017 lab science test 1': '',
            '2019 lab_science_term_1': '',
            '2020 Lab science test 1': '',
            '2021 lab science T1': '',
            '2022 Lab Science Test 1 -': '',
            '2023 Lab Science Test 1': '',
            'Lab Science 1': '',
            'LAB SCIENCE TEST 1 COLLECTION': '',
            '2013 lab science Test 2': '',
            '2014 Lab Science Term 2 Past Papers': '',
            '2017 lab_science_term_2': '',
            '2018 lab_science_term_2': '',
            '2019 lab_science_term_2': '',
            '2020 Lab Science test 2': '',
            '2021 Lab Science test 2 ': '',
            '2021 Lab science Test 2': '',
            '2022 lab science test 2': '',
            '2023 Lab Science Test 2': '',
            'Lab science possible essay questions term 2': '',
            'lab science test 2': '',
            '2015 lab_science_term_3': 'https://drive.google.com/file/d/1SKD8C72JNlXjUZfWmEglTkg6xZnZpOfp/view?usp=drive_link',
            '2016 lab_science_term_3': 'https://drive.google.com/file/d/1sNN67o47Klt8ppQ75EKqJtASvfT9v0wF/view?usp=drive_link',
            '2017 lab science term 2': 'https://drive.google.com/file/d/1USc8DqRsbR3bJyBwVFh9jrTDMTnImLQH/view?usp=drive_link',
            '2017 lab_science_term_3': 'https://drive.google.com/file/d/1Bbgbm-mnqsZkUhmmVeZMH8NWzGICHszb/view?usp=drive_link',
            '2018 Lab_Science_term_3': 'https://drive.google.com/file/d/1uUULIRlH_UdpnqUX8Hl5ql8i7RYLes1L/view?usp=drive_link',
            '2019 lab_science_term_3': 'https://drive.google.com/file/d/12dVoteZwIkqZM9Mk3giZX_s4VmI_Yh-c/view?usp=drive_link',
            '2020 Lab science term 2': 'https://drive.google.com/file/d/1S4olfpmKjrRgEIPCsNj26YXys7hTrJ7O/view?usp=drive_link',
            '2021 lab science test 3  ✅': 'https://drive.google.com/file/d/1vwo_K4auI4aUmlprdCr7ORhRa2zLC2Jr/view?usp=drive_link',
            '2022 test 3 lab science ✅': 'https://drive.google.com/file/d/1kfiVT0UNLcL6nIXIw1nsLQ03iDTd_7zd/view?usp=drive_link',
            '2023 Lab Science Test 3 ✅': 'https://drive.google.com/file/d/1d60XWXisMRPpkqA2lat7PK66YtpWY4rW/view?usp=drive_link',
            'Lab Science Term 3 possible essays': 'https://drive.google.com/file/d/19GeZA7JXFnqzjmTBF-lER6g6PI-HNf3j/view?usp=drive_link',
            '2017 Lab Science sessional': 'https://drive.google.com/file/d/161-ocbFFtyIyfLJ4WeJxKtY2WuE048_0/view?usp=drive_link',
            '2018 lab Science Differed Sessional': 'https://drive.google.com/file/d/1gveMzYJpOYBxCu_fkfvQq47Mkq_rhn5x/view?usp=drive_link',
            '2018 Lab Science Sessional': 'https://drive.google.com/file/d/1SeKFZdxYnt7KRSu1lNMKZoanQye-M7_m/view?usp=drive_link',
            '2019 Lab Science deffered sessional': 'https://drive.google.com/file/d/158IQFw_DFD8GMhYBtW60jE7z8skQHomn/view?usp=drive_link',
            '2019 Lab Science Sessional': 'https://drive.google.com/file/d/1fyHjWVQcLo8DzCH1WRdzaQBWUPhoEuFu/view?usp=drive_link',
            '2020 lab science sessional': 'https://drive.google.com/file/d/15OWMwGGgedUzxVyVdbK5fQSPsOohzsc8/view?usp=drive_link',
            '2021 Lab Science Sessional ✅': 'https://drive.google.com/file/d/1pf3hNfeDPsYZV_Nqg-xRKRJvQcl-MuIg/view?usp=drive_link',
            '2021 lab science sup': 'https://drive.google.com/file/d/1CkJZgAWjLB4iNj9u0pQNl8KNnC101YpF/view?usp=drive_link',
            '2022 and 2020 differed sessional lab science': 'https://drive.google.com/file/d/1N905aAmUN0TAoeeJucomTfATXnXdScyu/view?usp=drive_link',
            '2020 Test': 'https://drive.google.com/file/d/1KaKOHuD-BhXyCNnyo_ezk1CdE3EAKkD9/view?usp=drive_link',
            '2021 Sessional': 'https://drive.google.com/file/d/13IO0FNc9OgPFT7RTctGNSrR86BuOcIfC/view?usp=drive_link',
            '2022 Sessional Dec': 'https://drive.google.com/file/d/1gJEiTGMCL3xSsIBNuTla0OpLYOZhqLVW/view?usp=drive_link',
            '2022 Sessional April': 'https://drive.google.com/file/d/1sWLvTXCp6fbHLRKfoEXM_LDrWs_lbqs_/view?usp=drive_link',
            '2023 Def Sessional': 'https://drive.google.com/file/d/1QKt1avFPTWATWHBGNSFCGhoPJ4c8Unlv/view?usp=drive_link',
            '2023 Test Term 1': 'https://drive.google.com/file/d/1429vMxs8cM2x2bGKK0BhUJFxeqcDjJ7z/view?usp=drive_link',
            '2023 Test Term 2': 'https://drive.google.com/file/d/1V7Ax3a0lWTg4HXuCn06CeTZ4A4vLARCF/view?usp=drive_link',
            '2024 Sessional': 'https://drive.google.com/file/d/11km5H24Hibw1Kd6wXVH5wEKdX4GaR8HI/view?usp=drive_link',
            '2024 Test': 'https://drive.google.com/file/d/1-0eXC2wwfHUu1xD1KD_3X7MSmGuDlGHY/view?usp=drive_link',
            '2025 Test Term 1': 'https://drive.google.com/file/d/1GttZft6lUgjdI_qK78h4LvXfcbuiJfxp/view?usp=drive_link',
            '2025 Test Term 2': 'https://drive.google.com/file/d/1V44RKzYqk3MY1DdlsbTUMl10ezdzucZL/view?usp=drive_link',
            '2025 Test Term 3': 'https://drive.google.com/file/d/1cHNrdAQDqoBMtUDJq4GDdEIE2nDjpZOR/view?usp=drive_link',
            'Compiled Past Papers Part 1': 'https://drive.google.com/file/d/1cqM5rFA2QVpK56a9iXbwow62MMflyWxO/view?usp=drive_link',
            'Compiled Past Papers Part 2': 'https://drive.google.com/file/d/1-x7x9Qz1UFbsWYVVSvuNBLXJEdHkybm_/view?usp=drive_link',
            'Heamatology Practice Questions': 'https://drive.google.com/file/d/1ykgKjGbwoLwkBTk1nAcbXqG0x5889V7o/view?usp=drive_link',
            'Parasitology Practice Questions': 'https://drive.google.com/file/d/1aboifmNexlzakZ1WU94EBRiI9IJiKLaO/view?usp=drive_link',
            'Public Health Past Papers': 'https://drive.google.com/drive/folders/1yr5nQIUcoqmgtezewhJWTB21awS91X20?usp=drive_link',
            '2021 Sessional': 'https://drive.google.com/file/d/13IO0FNc9OgPFT7RTctGNSrR86BuOcIfC/view?usp=drive_link',
            '20something Sessional PH': 'https://drive.google.com/file/d/12Ru35MAck4b7epbluvTmPuPPboi40Mf3/view?usp=drive_link',
            '20something Test PH (biostats)': 'https://drive.google.com/file/d/1bHpkT8sv7DjsIUpLFUW5Vex9vPh55Kkk/view?usp=drive_link',
            '2017 Quiz 1 PH (biostats)': 'https://drive.google.com/file/d/1gR4DOQ8TWgkBoOSCa3wLDLoTmafxrYbd/view?usp=drive_link',
            '2017 Sessional PH': 'https://drive.google.com/file/d/1HqlXT_pGmbxMy5tN3j-wFiu2TLiXI-9I/view?usp=drive_link',
            '2017 Test 3 PH (biostats)': 'https://drive.google.com/file/d/1unmCs71LFcCwpMLL8QC2ebZA7EwIy8gW/view?usp=drive_link',
            '2018 Quiz 2 PH (biostats)': 'https://drive.google.com/file/d/1vQazpcphqmcSfIZk3AVrTuX7wdO3EAR4/view?usp=drive_link',
            '2018 Sessional PH': 'https://drive.google.com/file/d/10UAcnK9CPTncM3Z_yyXOsdVEYFjjnLiu/view?usp=drive_link',
            '2018 Test 3 PH (biostats)': 'https://drive.google.com/file/d/18Tapd_DySdvVnITDukhqAsTgbaCjIvdM/view?usp=drive_link',
            '2019 Sessional def PH': 'https://drive.google.com/file/d/16WBsKRCokRwKKdgaB45XRoKdoht896ws/view?usp=drive_link',
            '2019 Sessional PH': 'https://drive.google.com/file/d/1ZC1JD_eLN53ieJAAwtYj2Kbuv5Fw5hWL/view?usp=drive_link',
            '2019 Test 1 PH (research)': 'https://drive.google.com/file/d/12pI5KNa5chTkZOdrMLRKW68UJyRiR4-w/view?usp=drive_link',
            '2019 Test 2 (biostats)': 'https://drive.google.com/file/d/18qI5u70CKuf5p2dd8Fqu9TJJVZc7afzG/view?usp=drive_link',
            '2019 Test 3 PH (biostats)': 'https://drive.google.com/file/d/12Kn3iAPAlttOj35MjsYS4od2HcAuB2aG/view?usp=drive_link',
            '2020 Sessional PH': 'https://drive.google.com/file/d/1VTZFwGO6DIMYsoi5v4jc93gLDYueDCrR/view?usp=drive_link',
            '2020 Test 1 def PH': 'https://drive.google.com/file/d/1YH7bF66yTyfadvkRz2a3N5rifa71BH70/view?usp=drive_link',
            '2020 Test 1 PH (research)': 'https://drive.google.com/file/d/15y7Okj3zZ__hp1BoSjheE92SV6L6M2Bt/view?usp=drive_link',
            '2020 Test 3 PH (biostats)': 'https://drive.google.com/file/d/1DQzvE-DbBfK5ScBlAw2JBjETuB8nhKtT/view?usp=drive_link',
            '2021 Sessional PH': 'https://drive.google.com/file/d/1nOudO2yUQzYht_UHTkzgYeYygRnxLzUa/view?usp=drive_link',
            '2021 Test 1 PH (biostats)': 'https://drive.google.com/file/d/1LacIGwtdlhfdmoznRrN3a_BTj_WqT_gn/view?usp=drive_link',
            '2021 Test 2 PH (biostats)': 'https://drive.google.com/file/d/1zEs1WnquTNls5c4GYUnnc19iuSSlOnHB/view?usp=drive_link',
            '2021 Test 2 PH (biostats)2': 'https://drive.google.com/file/d/1okDcglLx8AQfEKPWEbDSaB0YopwmRAdP/view?usp=drive_link',
            '2021 Test 3 PH (biostats)': 'https://drive.google.com/file/d/1mZ-7YMaWyBasMGAGy9zpQzDwapR0iYBi/view?usp=drive_link',
            '2022 Sup exam PH': 'https://drive.google.com/file/d/1t7HNe0IWoglE5oSMNgOKMwnimkSghUxX/view?usp=drive_link',
            '2022 Test 1 PH (biostats)': 'https://drive.google.com/file/d/1ZI_o5bRNXbW0v9SabDaJ1HQEgJfUMF3Y/view?usp=drive_link',
            '2022 Test 1 PH (research)': 'https://drive.google.com/file/d/1Z68MwCbp26fAuWWw3RYaITO7mB1Gnvd9/view?usp=drive_link',
            '2022 Test 2 PH (epidemiology)': 'https://drive.google.com/file/d/1xCZRXicKwR0C46df4gIbNex35kSwGsaX/view?usp=drive_link',
            '2022 Test 3 PH (biostats )': 'https://drive.google.com/file/d/1MyyGsIL1E9RqRNqUSa-1uHV9F2MkQB7t/view?usp=drive_link',
            '2023 Public Health Test 3 section B & C': 'https://drive.google.com/file/d/1_NyeCXMTro2XocATWL10BHY0XBx__eZC/view?usp=drive_link',
            '2023 Public Health Test 3': 'https://drive.google.com/file/d/1R3ATEvBAUHDwcU3Y-1y5E9wKBgDTRJb8/view?usp=drive_link',
            '2023 Test 3 PH (biostats)': 'https://drive.google.com/file/d/1nedqtyQz4Fp1WiDCKRNwxzQewHmOAsaS/view?usp=drive_link',
            'Biostatistics MCQs': 'https://drive.google.com/file/d/19evouyEKsJM6Zh3ONxHX2Yui3z11uH1e/view?usp=drive_link',
            'BIOSTATISTICS mcqs': 'https://drive.google.com/file/d/1GOfQ5d6uy28YSU_r0kNK1oWLnr3dvJJX/view?usp=drive_link',
            'PH WEAPON': 'https://drive.google.com/file/d/1ilq21n5I1llMCPqMc7qP0Thky_s1hlVl/view?usp=drive_link',
            'pht2': 'https://drive.google.com/file/d/1jNdkwkLc9sR_kQ6xn3SPC06M58-M3rMT/view?usp=drive_link',
            'Public Health Questions from Tutorial': 'https://drive.google.com/file/d/1aOv4bXyvBjMrS5kVOgEidGHW6SLFRdP7/view?usp=drive_link',
            'public health test 1 2022': 'https://drive.google.com/file/d/1Nweq0sOJKT6Xwk_Y_GTFszLSsgzIyrgG/view?usp=drive_link',
            '2025 Test Surgery': 'https://drive.google.com/file/d/1NvIi2e8yLT_cjcxCGwV0kOj6RqkxQEAS/view?usp=drive_link',
            '2024 Test Surgery': 'https://drive.google.com/file/d/1SRsTajXDmz6DQ4-DdDrLK51dWuEL5N-Z/view?usp=drive_link',
            '2024 Test 2': 'https://drive.google.com/file/d/1wlbDbixqNp-Re6D-JhKf0Yh5nCDGZt1N/view?usp=drive_link',
            '2023 Test 1 Surgery': 'https://drive.google.com/file/d/1_irWaPPbK5n1WO0f1GQsS73EOSVsMVJa/view?usp=drive_link',
            '2023 Test 2 & 3 Surgery': 'https://drive.google.com/file/d/1duw6k0slM-SXeTBN00ei9-24_Kh15Ihl/view?usp=drive_link',
            '2023 Term 4 Surgery': 'https://drive.google.com/file/d/1xsgBa0xGnSBaSwrrhilMkXyOQ8L_E2eY/view?usp=drive_link',
            '2023 Test Surgery': 'https://drive.google.com/file/d/1FWdiBk59Gr8YrBmOd3LVyebXTF-SEmj4/view?usp=drive_link',
            '2022 Term 4 Surgery': 'https://drive.google.com/file/d/1cQxpsZIyMqLixPvOPxebkol5q2VhC9kK/view?usp=drive_link',
            '2021 Sept Test Surgery': 'https://drive.google.com/file/d/1Xv0PVYRLdLjKdY5ouyNk0TH2QHb9dQ7s/view?usp=drive_link',
            'OSCE Test Surgery': 'https://drive.google.com/file/d/1aHEXKk_7rqhk_KV0r4xm9eOWG6abYwml/view?usp=drive_link',
            'Term 2, 3, 4 Test Surgery': 'https://drive.google.com/file/d/1etzIJ58RKWy_UcWCTcGVHGBr_DiGa4F8/view?usp=drive_link',
            'Term 1 Test Surgery': 'https://drive.google.com/file/d/17-POlkxb2pV68RPWuVeYnnwUEAKYPsBC/view?usp=drive_link',
            'Online Test Revision Surgery': 'https://drive.google.com/file/d/10VMjv91otcHDJ41kt-431tQhtH3fEvIk/view?usp=drive_link',
            '2026 Test 1 IMED': 'https://drive.google.com/file/d/1YOUR_HTML_ANSWERED_2021_SEPT_SURGERY/view?usp=drive_link',
            '2017 Test 1 biochem 3rd Year': 'https://drive.google.com/file/d/1ksoYCKXrf8sBigTOSOyZWDVct-SmPTTn/view?usp=drive_link',
            '2020 Test 1 biochem 3rd Year': 'https://drive.google.com/file/d/1G_xStlMthg_qaYZEHud35vF_t9KTjQsw/view?usp=drive_link',
            '2021 Test 1 biochem 3rd Year': 'https://drive.google.com/file/d/1rR2zmaudJo_ZcWXasKJKEHIO7BFwGR6J/view?usp=drive_link',
            '2022 Test 1 biochem 3rd Year': 'https://drive.google.com/file/d/1hiFIq_FM365S5_gWAxHLlk9NsMponlm1/view?usp=drive_link',
            '2023 Test 1 biochem 3rd Year': 'https://drive.google.com/file/d/1lrHzljPTtnPLs5-rDuz-D2jV3HC7VKSp/view?usp=drive_link',
            '2024 Test 1 biochem 3rd Year Biomed': 'https://drive.google.com/file/d/1XmWTO8C03Fjo2WCKpsDZ2N-8A9tr_cPY/view?usp=drive_link',
            '2024 Test 1 biochem 3rd Year': 'https://drive.google.com/file/d/16xLEeA3mB8ziwHnw9ZluNxx2UwjlSzPx/view?usp=drive_link',
            'BIOCHEM TEST 1 COLLECTION.pdf': 'https://drive.google.com/file/d/1vhnkK2eL2YbSnKPPOTg4xNJIF3KDziQ0/view?usp=drive_link',
            'Biochem test 1 sample-1.pdf': 'https://drive.google.com/file/d/1ZZosoVdhkhJuHDXjcHRcydH9CZuESqHs/view?usp=drive_link',
            '20something Test 2 Def biochem 3rd Year': 'https://drive.google.com/file/d/1yLZGxrh6eh0j2yRWQZ3LKP63Fn4HfMEd/view?usp=drive_link',
            '2021 Test 2 biochem 3rd Year': 'https://drive.google.com/file/d/1BNA4ShEDgN9eNfXqEt15J43vZZvAjHXz/view?usp=drive_link',
            '2023 Test 2 biochem 3rd Year': 'https://drive.google.com/file/d/1BFieotIGIpAcZ7poAxRWLTaGyDnyC-kI/view?usp=drive_link',
            '2024 Test 2 biochem 3rd Year Biomed': 'https://drive.google.com/file/d/1QTQNRujaF_DATX-2ES9oE0bfODwR4ytC/view?usp=drive_link',
            '2024 Test 2 biochem 3rd Year': 'https://drive.google.com/file/d/1kwH5opoR2CBVlvZaDS4Q692-6cp5CauI/view?usp=drive_link',
            'Biochemistry 2025 test 2 - ToToZ App.pdf': 'https://drive.google.com/file/d/1y5APt3wfj12MAxXN6w9aryoQM5mwZ9Wt/view?usp=drive_link',
            '2017 Test 3 biochem 3rd Year': 'https://drive.google.com/file/d/1IFfJXZr-ciUHBhZllIYBnbE1-XbSB6qZ/view?usp=drive_link',
            '2018 Test 3 biochem 3rd Year ✅': 'https://drive.google.com/file/d/1KjQFOthOtdcDxRg6clrd6dEoPhVZsk7J/view?usp=drive_link',
            '2019 Test 3 biochem 3rd Year ✅': 'https://drive.google.com/file/d/1vD7YELBTEDi33bmS8RYuRGZtnsgvjlLJ/view?usp=drive_link',
            '2021 Test 3 biochem 3rd Year ✅': 'https://drive.google.com/file/d/1GjdcoFtpfMHisP7KzxS9eo8Nun8ZnBdw/view?usp=drive_link',
            '2023 Test 3 biochem 3rd Year ✅': 'https://drive.google.com/file/d/1mBaVY9YmCGOTZbG8jfar66swoaeBE9tz/view?usp=drive_link',
            '2025 Test 3 biochem 3rd Year ✅': 'https://drive.google.com/file/d/12k6Hy0ilWuCeapwZVCGyqDUObTCqCuZF/view?usp=drive_link',
            '2022 Test 3 biochem 3rd Year ✅': 'https://drive.google.com/file/d/1pL20tHRoHo7VJAAX2mEHLHt7LwZhRn2i/view?usp=drive_link',
            'Biochem term 3 Written section year 3.pdf': 'https://drive.google.com/file/d/1TquQ2IW09mRMHuKJQaE9WGeqPs5f8OrH/view?usp=drive_link',
            '20something Sessional biochem 3rd Year': 'https://drive.google.com/file/d/1AJ_RduRYnOTBSiYgBcIzV6k9R8j3U_hp/view?usp=drive_link',
            '2017 Sessional biochem 3rd Year': 'https://drive.google.com/file/d/1apujUOk-EKMe9q9Q_KjR10r-oEFE8QwH/view?usp=drive_link',
            '2018 Sessional biochem 3rd Year': 'https://drive.google.com/file/d/17j36ZJxKov-kGEhtlE6Epri-9iSOXGHW/view?usp=drive_link',
            '2020 Sess biochem 3rd Year': 'https://drive.google.com/file/d/1DdgXl2mc-aoQhEFAFDh3Vp2tMmPDRN24/view?usp=drive_link',
            '2020 Sessioanl Deffered Biochem 3rd Year': 'https://drive.google.com/file/d/1FK8C3WDFDVtVJjQZO90E-c6mU2W6RxYo/view?usp=drive_link',
            '2021 Sess Def biochem 3rd Year': 'https://drive.google.com/file/d/1rnX9s1ZWIH344GoloHBTKVDJZv_60-I9/view?usp=drive_link',
            '2021 Sess Sup biochem 3rd Year': 'https://drive.google.com/file/d/1jjMfvGCrNSja4Z3nJ22LX9b0TpXzM3Ld/view?usp=drive_link',
            '2021 Sessional biochem 3rd Year': 'https://drive.google.com/file/d/1ndnu6EuHY4xboOtz8Ojm8QdVu6NenXsv/view?usp=drive_link',
            '2022 Sessional biochem 3rd Year ✅': 'https://drive.google.com/file/d/1R2VU8CIFa8QjMwVUiOnm8iStF9mIRV40/view?usp=drive_link',
            '2023 Sessional biochem 3rd Year ✅': 'https://drive.google.com/file/d/1GDyPsVNMNb9rfNmpStcZNG2WrguTPfm_/view?usp=drive_link',
            'Therapeutics Test 1 (MBS 330)': 'https://drive.google.com/file/d/1l1FljauzBuWR8wle0v25x4QF82wlbp0R/view?usp=drive_link',
            '2023 Therapeutics Test 1 (MBS 330)': 'https://drive.google.com/file/d/1D-MYaEsEtuj2l01DRoreKWeoIqW3evlb/view?usp=drive_link',
            '2021 Test 1 (MBS 330)': 'https://drive.google.com/file/d/13Y0YtXKSvOeSNbqLlP8CkC8jbD8SnHZF/view?usp=drive_link',
            '2021 Therapeutics Test 2': 'https://drive.google.com/file/d/1IdRv-5FkHlK5EvhgJS64Qyh-uGeGfNuR/view?usp=drive_link',
            '2021 Therapeutics Test 3 ✅': 'https://drive.google.com/file/d/1kuKzWoDLimt9-XHUZqqS4O6tk8ga_dIf/view?usp=drive_link',
            '2022 Therapeutics Test 1 (MBS 330)': 'https://drive.google.com/file/d/1t5L5q-8P6hEtZLNdsQER6Fn1yFmu_PDo/view?usp=drive_link',
            '2022 Therapeutic test 2': 'https://drive.google.com/file/d/1qJzaMH64Vye3L4LhG3qm0bWlGvlZGTri/view?usp=drive_link',
            '2022 Test 3 Therap 3rd Year ✅': 'https://drive.google.com/file/d/11I4mNFDxgpf3cxNOJOkRABWS7n93VtrT/view?usp=drive_link',
            '2023 Therapetuics Test 2 ✅': 'https://drive.google.com/file/d/1wQjVhwHA-uLhqG7Evg4Hzc6Ugq6nph9d/view?usp=drive_link',
            '2023 Therapeutics Tests 3 ✅': 'https://drive.google.com/file/d/1I-xKdswZgCNt2E4wSYhK57vM1QtCCv3b/view?usp=drive_link',
            'Therapeutics biomed T3 2023 ✅': 'https://drive.google.com/file/d/1oh3FfM03g8LEdqWg22bxyAs-rv0hudo7/view?usp=drive_link',
            'Therapeutics week 3 Test ✅': 'https://drive.google.com/file/d/1pWDvvn17q1jgxa5BiqC_pPCxQuTi3VTi/view?usp=drive_link',
            '2024 Therapeutics (MBS 330) Test 1': 'https://drive.google.com/file/d/1lbLpcjW1XfVZ5OWeYVUWqWaK7YS4c0D8/view?usp=drive_link',
            '2024 Therapeutics MBS330 test 2 ✅': 'https://drive.google.com/file/d/1hKHnNixwl024_NHAaa52FbbpJ0ZKsqQW/view?usp=drive_link',
            'Therapeutics 2021 Sessional': 'https://drive.google.com/file/d/1baY-p50iaeEhGaYZf2RCslBV68vU7Vib/view?usp=drive_link',
            'Therapeutics 2021 Sup': 'https://drive.google.com/file/d/1v5s6QKrQxnCHQ5JLgk_77MTWDdoiLVGL/view?usp=drive_link',
            'Therapeutics 2022 Sessional': 'https://drive.google.com/file/d/1DJ5kyOvU9YIZSpiCh9AMNLgaeq0X7m0k/view?usp=drive_link',
            'Therapeutics 2024 Sessional': 'https://drive.google.com/file/d/1qpHhGkTN7s94-YYRyAi74qCGRcGKUPu-/view?usp=drive_link',
        };

        // ---- VIDEO DATA: maps topic names to an array of video objects with YouTube URLs ----
        const videoData = {
             'Ovulation and Menstruation': [
                { title: 'Full Class Lecture', url: 'https://drive.google.com/file/d/1I4Tvtj2C5-vJK_io-Vl5H5gMgPVPA-7p/view?usp=drivesdk' },
            ],
            'Epithelial Tissue': [
                { title: 'ToToZ Epithelial Lesson', url: 'https://drive.google.com/drive/folders/1HKQMqWWSZFxZVTbF6AJZnQVGczFYH9HH?usp=drive_link' },
                { title: 'Histology Epithelial Slides', url: 'https://drive.google.com/file/d/11xst_hi_PMxGHXNe4oFJBXCPTgB8q5S8/view?usp=drive_link' },
            ],
            'Histological Techniques': [
                { title: 'Introduction to Hist Lesson 1', url: 'https://youtu.be/KxeVvs11gZ8?si=2pS_uT-bE9vLZh-X' },
                { title: 'Introduction to Hist Lesson 2', url: 'https://youtu.be/Ne81-Imfcig?si=RqrkBS5VY71Qkumc' },
            ],
            'Microscopy and Cell': [
                { title: 'Microscopy and Cell Lesson', url: 'https://drive.google.com/file/d/1OOCGc-sxacV48CXmb67tV-wNbUl4Q9gL/view?usp=drivesdk' },
            ],

            'Introduction to Bacteriology': [
                { title: 'Intro to Bacteria Lesson', url: 'https://drive.google.com/file/d/1JwAX20CU8sypVfHYNqFTXKuYjPTgAHtC/view?usp=drive_link' },
            ],

            'Introduction to Pathology': [
                { title: 'Intro to Pathology Videos', url: 'video.html?topic=intro-patho' },
            ],

            'Female Reproductive System Pathology': [
                { title: 'Pathoma Female Reproductive System', url: 'video.html?topic=female-reprod' },
            ],

            'Inflammation': [
                { title: 'Pathoma Videos', url: 'video.html?topic=inflammation' },
            ],

            'Liver and Gall Bladder': [
                { title: 'ToToZ Online Lesson', url: 'https://drive.google.com/file/d/1HWJxbV03f_krcuKKgsakjVnuKh5QfKd-/view?usp=drivesdk' },
            ],

            'Large Intestines': [
                { title: 'ToToZ Online Lesson', url: 'https://drive.google.com/file/d/1_sUT1iOnwqMD5fCPFcwDaBF86Yjgj73d/view?usp=drivesdk' },
            ],

            'Anterior Abdominal Wall': [
                { title: 'ToToZ Online Lesson', url: 'https://drive.google.com/file/d/1WFQGVWzJIVItl5uDhg6xbrThivHRsrPT/view?usp=drivesdk' },
            ],

            'Oral Cavity': [
                { title: 'ToToZ Online Lesson', url: 'https://drive.google.com/file/d/1T9YV0sGr_CJjcNPLiqMiGdvsPgcQetox/view?usp=drivesdk' },
            ],

            'GIT Histology': [
                { title: 'ToToZ Online Lesson', url: 'https://drive.google.com/file/d/1C0rru5iNdPyjrgoX9NwiDFtg6nMWpbvr/view?usp=drivesdk' },
            ],


            'Male Histology': [
                { title: 'ToToZ Online Lesson', url: 'https://drive.google.com/file/d/1rGgQT_iuTgyfPLyaH6lDnBItLHryjkj5/view?usp=drivesdk' },
                { title: 'Full Online Lesson', url: 'https://drive.google.com/file/d/1bsh7uyW1j08EnvXAomxSz1cPmOqxMGLW/view?usp=drivesdk' },
            ],

            'Female Histology': [
                { title: 'Online Lesson', url: 'https://drive.google.com/file/d/1SjHIVUhh0ttiTSB1OT9qwDZjSV83MnzA/view?usp=drivesdk' },
            ],


            'Introduction to Pharmacokinetics and Pharmacodynamics': [
                { title: 'Part 1', url: 'https://drive.google.com/file/d/1SD5a-0IUPYeC_MWhUIsTo3jnFqFm7V4j/view?usp=drive_link' },
                { title: 'Part 2', url: 'https://drive.google.com/file/d/1j_zcrtWEU8JuJsvG3eqpjTbZbctf6ESH/view?usp=drive_link' },
                { title: 'Part 3', url: 'https://drive.google.com/file/d/1mQA0Kf2b8DcKGsJ9FOkrW3rm1AYcYwOD/view?usp=drive_link' },
                { title: 'Part 4', url: 'https://drive.google.com/file/d/1rdSlDd8Dh0ccVFepDPZCAq4OiRo1ez2n/view?usp=drive_link' },
                { title: 'Part 5', url: 'https://drive.google.com/file/d/1_wV6-EMYXfNv1JNFtKr2wxXn6NOO57QL/view?usp=drive_link' },
                { title: 'Part 6', url: 'https://drive.google.com/file/d/1S4r4RGgM6bJZoU0DplJQ00oLYWzl1S69/view?usp=drive_link' },
            ],

            'Pelvic Musculature': [
                { title: 'Pelvic Muscles', url: 'video.html?topic=pelvis-muscles' },
            ],

            'Pelvic Neurovasculature': [
                { title: 'Pelvic Blood Supply', url: 'video.html?topic=pelvis-supply' },
            ],

            'Neck Musculature': [
                { title: 'Neck Muscle Compartments', url: 'video.html?topic=neck-muscle' },
            ],

            'The Cardiovascular System': [
                { title: 'ECG Part 1', url: 'https://drive.google.com/file/d/1hNmfT_hC8B7SQ9z3w57oZsNc66K6FSBC/view?usp=drivesdk' },
                { title: 'ECG Part 2', url: 'https://drive.google.com/file/d/14UXNy8fHgw_lxym94nTvvrjo7RY-KyZF/view?usp=drivesdk' },
                { title: 'Cardiac Cycle', url: 'https://drive.google.com/file/d/1-Y8DA1EUN17HGQEmWT0sqR5UzqBjoaTb/view?usp=drivesdk' },
            ],
            'Synapse': [
                { title: 'Synapse Part 1', url: 'https://drive.google.com/file/d/1JLfq58GhcYszDHw1k04JK3gkEzfBQ8b7/view?usp=drivesdk' },
                 { title: 'Synapse Part 2', url: 'https://drive.google.com/file/d/1FIX0T7KNxMLNOtMbZvqvHcb9FrcFFcP5/view?usp=drivesdk' },
                 { title: 'Synapse Part 3', url: 'https://drive.google.com/file/d/1YwczU5ttpt1U45Sk2stC339JIeurmUww/view?usp=drivesdk' },
                 { title: 'Synapse Part 4', url: 'https://drive.google.com/file/d/1xy54FXpuPfCS4l8x95hUCmtfvdCZMXVN/view?usp=drivesdk' },
            ],
            'Smooth Muscle': [
                { title: 'Smooth Muscle Video', url: 'https://drive.google.com/file/d/1T9Z2KNMiD5EW40okZ9REVtYBQDS8Krt0/view?usp=drivesdk' },
            ],
            'Membrane Transport': [
                { title: 'Membrane Transport Part 1', url: 'https://drive.google.com/file/d/1oVO-3zmydZysjSCsCcdL6WqVEjGTStrt/view?usp=drivesdk' },
                { title: 'Membrane Transport Part 2', url: 'https://drive.google.com/file/d/1h3NOew0TzdWD_xgaqHnMHNMwUHFQ7NXn/view?usp=drivesdk' },
                { title: 'Membrane Transport Part 3', url: 'https://drive.google.com/file/d/1LEECDmTmIhoMVjwaPWsaPPcxTigoVRgu/view?usp=drivesdk' },
                { title: 'Membrane Transport Part 4', url: 'https://drive.google.com/file/d/1rYTkO2YvVJ0G-SMUctWw2fLRXW9XVw4o/view?usp=drivesdk' },
            ],
            'Respiratory System': [
                { title: 'Mechanics of Breathing', url: 'https://drive.google.com/drive/folders/1pEsK7OHr5WUYgPdC15GBT-JjmjUfYRtj' },
            ],
            'GIT Pathology': [
                { title: 'Pathoma Videos GIT Pathology', url: 'video.html?topic=git-pathology' },
                { title: 'Oral Cavity', url: 'https://drive.google.com/file/d/1vBYQ8HkiQbizZJ20tlhXM4XZG7cuWrYw/view?usp=drivesdk' },
                { title: 'Salivary Gland', url: 'https://drive.google.com/file/d/1r60x4WFgALsEKNmGZjc3FJV3qeNuKQmz/view?usp=drivesdk' },
                { title: 'Esophagus', url: 'https://drive.google.com/file/d/160DPqVQJIwA0hloesLhR-cEV963x4dcl/view?usp=drivesdk' },
                { title: 'Stomach', url: 'https://drive.google.com/file/d/1LV8ks01hDDTIxtLFZ9f6kpEoBIJByDvd/view?usp=drivesdk' },
                { title: 'Small Bowel', url: 'https://drive.google.com/file/d/1QLr9aVOuwQaHjeelQe8FED6eacRYCEj1/view?usp=drivesdk' },
                { title: 'Appendix and IBD', url: 'https://drive.google.com/file/d/1-T5gT-cD4SZfSlVaPJEk6ROJimNpqioX/view?usp=drivesdk' },
                { title: 'Colon', url: 'https://drive.google.com/file/d/1UYwoLaSl5Zw-P4gnLttWbhlbKIsauiJG/view?usp=drivesdk' },
                { title: 'Colorectal Carcinoma', url: 'https://drive.google.com/file/d/1DQ8xS_zkR4Q_5qvhRcFHZRI2ZAZp7IFF/view?usp=drivesdk' },
            ],
            'Accessory Organos of the GIT': [
                { title: 'Pathoma Videos Accessory Organs Pathology', url: 'video.html?topic=accessory_organs_git' },
            ],
            'Nucleotide Metabolism': [
                { title: 'Lesson Video Part 1', url: 'https://drive.google.com/file/d/1m3Tjby8Zo9bgV5jviE90_cQX5ktMMmQ-/view?usp=drive_link' },
                { title: 'Lesson Video Part 2', url: 'https://drive.google.com/file/d/1bFizeAl3LE5C6F83JRLxPHkHhiOvHkT-/view?usp=drive_link' },
                { title: 'Lesson Video Part 3', url: 'https://drive.google.com/file/d/1wIz9zx3GVtrmCpm5tJAW8Qm_YApP8Va5/view?usp=drive_link' },
                { title: 'Lesson Video Part 4', url: 'https://drive.google.com/file/d/17iESSKSJSGFOg8vhDe7xkW6d_tcQxfNJ/view?usp=drive_link' },
                { title: 'Lesson Video Part 5', url: 'https://drive.google.com/file/d/1nSksPoClH6RJs39Lc8tCwrv2PGlesHSg/view?usp=drive_link' },
                { title: 'Lesson Video Part 6', url: 'https://drive.google.com/file/d/1NudS5aGp6avIaTSxpgtiP2GgwEsB8SMZ/view?usp=drive_link' },
                { title: 'Lesson Video Part 7', url: 'https://drive.google.com/file/d/1QGXcvUEGdCW_iFzzDr8NT3fbiP9vO-NR/view?usp=drive_link' },
                { title: 'Lesson Video Part 8', url: 'https://drive.google.com/file/d/102ZLn-YMzmUHINFO9rzNkglih8rm5TJz/view?usp=drive_link' },
            ],
            'Central Dogma of a Cell: DNA Replication': [
                { title: 'Lesson Videos', url: 'https://drive.google.com/file/d/15DmUnGUoVpZ_z9Z7rJj72Bfh7YfRuGy-/view?usp=drive_link' }
            ],
            'DNA Damages and DNA Repair Mechanism': [
                { title: 'Lesson Videos Part 1', url: 'https://drive.google.com/file/d/1n6GWJwyI2x9DxnsWpFXRJ__G8c5xutD9/view?usp=drive_link' },
                { title: 'Lesson Videos Part 2', url: 'https://drive.google.com/file/d/12VYoPSn86OlnsIVzTYjLByqeiOxe1u-E/view?usp=drive_link' },
            ],
            'Transcription and RNA Processing': [
                { title: 'Lesson Videos', url: 'https://drive.google.com/file/d/1vNqUhr7IuuK_TlwCm5-ZCCLfZvvkVuQ7/view?usp=drive_link' }
            ],
            'Head Osteology': [
                { title: 'Superior View of the Skull', url: 'video.html?topic=sup-view-skull' },
                { title: 'Midsagittal View of the Skull', url: 'video.html?topic=midsag-view-skull' },
                { title: 'Posterior LateraL View of the Skull', url: 'video.html?topic=post-view-skull' },
                { title: 'Anterior Lateral View of the Skull', url: 'video.html?topic=ant-view-skull' },
                { title: 'Calvaria', url: 'video.html?topic=calvaria' },
                { title: 'Ethmoid Bone', url: 'video.html?topic=ethmoid' },
                { title: 'Sphenoid Bone', url: 'video.html?topic=sphenoid' },
                { title: 'Temporal Bone', url: 'video.html?topic=temporal' },
                { title: 'Mandible', url: 'video.html?topic=mandible' }
            ], 
            'Head Musculature': [ 
                { title: 'Masseter Muscle', url: 'video.html?topic=masseter' },
                { title: 'Temporal Muscle', url: 'video.html?topic=temporal-muscle' },
                { title: 'Muscles of Mastication', url: 'video.html?topic=mastication' },
                { title: 'Lateral Pterygoid Muscle', url: 'video.html?topic=later-pter' },
                { title: 'Muscles of the Tongue', url: 'video.html?topic=tongue-muscles' },
                { title: 'Medial Pterygoid Muscle', url: 'video.html?topic=medial-pter' }
            ],
            'Head Neurovasculature': [
                { title: 'Arteres of the Brain', url: 'video.html?topic=brain-arteries' },
            ],
            'Brain': [
                { title: 'Thalamus', url: 'video.html?topic=thalamus' },
                { title: 'Cerebral Cortex', url: 'video.html?topic=cortex',},
                { title: 'Cerebellum', url: 'video.html?topic=cerebellum' },
                { title: 'Medial View of the Brains', url: 'video.html?topic=medial-view-brain' }, 
                { title: 'Lateral View of the Brains', url: 'video.html?topic=lateral-view-brain' },
                { title: 'Horizontal View of the Brains', url: 'video.html?topic=horizontal-view-brain' },
                { title: 'Basal View of the Brains', url: 'video.html?topic=basal-view-brain' },
                { title: 'BrainStem', url: 'video.html?topic=brainstem' },
            ],
            'Central Nervous System': [
                { title: 'CSF FLOW', url: 'video.html?topic=csf-flow' },
            ],
            'Peripheral Nervous System': [
                { title: 'Cranial Nerves Overview', url: 'video.html?topic=overview' },
                { title: 'Olfactory Nerve', url: 'video.html?topic=1' },
                { title: 'Optic Nerve', url: 'video.html?topic=2' },
                { title: 'Oculomotor, Trochlear & Abducens Nerves', url: 'video.html?topic=3' },
                { title: 'Ophthalmic Nerve', url: 'video.html?topic=5a' },
                { title: 'Maxillary Nerve', url: 'video.html?topic=5b' },
                { title: 'Mandibular Nerve', url: 'video.html?topic=5c' },
                { title: 'Facial Nerve', url: 'video.html?topic=7' },
                { title: 'Vestibulocochlear Nerve', url: 'video.html?topic=8' },
                { title: 'Glossopharyngeal Nerve', url: 'video.html?topic=9' },
                { title: 'Vagus Nerve', url: 'video.html?topic=10' },
                { title: 'Accessory Nerve', url: 'video.html?topic=11' },
                { title: 'Hypoglossal Nerve', url: 'video.html?topic=12' },
            ],

            // ========== 2nd Year Therapeutics ==========
            // 'Common Terminologies Used in Pharmacology': [
            //     { title: 'Pharmacology Basics – Key Terms Explained',
            //         url: ' ' },
            //     { title: 'Introduction to Pharmacodynamics & Pharmacokinetics',
            //         url: ' ' },
            // ],
            // 'Membrane Transport and Absoprtion': [
            //     { title: 'Membrane Transport Mechanisms in Drug Absorption',
            //         url: ' ' },
            //     { title: 'Passive & Active Transport – Pharmacology',
            //         url: ' ' },
            // ],
            // 'Biovailability First-Pass Elimination': [
            //     { title: 'Bioavailability and First-Pass Metabolism',
            //         url: ' ' },
            //     { title: 'First-Pass Effect – Clinical Significance',
            //         url: ' ' },
            // ],
            // 'Drug Distribution': [
            //     { title: 'Drug Distribution – Volume of Distribution',
            //         url: ' ' },
            //     { title: 'Factors Affecting Drug Distribution',
            //         url: ' ' },
            // ],
            // 'Drug Excretion': [
            //     { title: 'Drug Excretion – Renal and Biliary Routes',
            //         url: ' ' },
            //     { title: 'Clearance and Elimination Half-Life',
            //         url: ' ' },
            // ],
            // 'Drug Metabolism': [
            //     { title: 'Video Lesson',
            //         url: 'https://drive.google.com/file/d/1L6VDY05Owy9llX_p6obPwCh4IGxAa4eH/view?usp=drive_link' },
            // ],
            // 'Routes of Administration': [
            //     { title: 'Enteral and Parenteral Routes of Drug Administration',
            //         url: ' ' },
            //     { title: 'Advantages and Disadvantages of Different Routes',
            //         url: ' ' },
            // ],
            // 'Therapeutic Drug Monitoring': [
            //     { title: 'Principles of Therapeutic Drug Monitoring',
            //         url: ' ' },
            //     { title: 'TDM in Clinical Practice – Case Studies',
            //         url: ' ' },
            // ],
            // 'Mechanism of Drug Action': [
            //     { title: 'Receptor Theory and Drug Action',
            //         url: ' ' },
            //     { title: 'Enzyme Inhibition and Drug Action',
            //         url: ' ' },
            // ],
            // 'Autonomic Pharmacology': [
            //     { title: 'Autonomic Nervous System – Overview',
            //         url: ' ' },
            //     { title: 'Sympathetic and Parasympathetic Pharmacology',
            //         url: ' ' },
            // ],
            // 'Neuro-Hormonal Transmision in the ANS': [
            //     { title: 'Neurotransmission in the Autonomic Nervous System',
            //         url: ' ' },
            //     { title: 'Hormonal Regulation of the ANS',
            //         url: ' ' },
            // ],
            // 'ANS Regulation': [
            //     { title: 'Regulation of Autonomic Function',
            //         url: ' ' },
            //     { title: 'Baroreflex and Autonomic Control',
            //         url: ' ' },
            // ],
            'Muscarinic Agonists': [
                { title: 'Online Video',
                    url: 'https://drive.google.com/file/d/1SbZE1Wygelul1C08OawoNVWi0jtZ2ewt/view?usp=drive_link' },
            
            ],
            'Muscarinic Antagonists': [
                { title: 'Online Lesson',
                    url: 'https://drive.google.com/file/d/1QrrNnRBKS6NPxskmKMRAdWnBRIpCxALC/view?usp=drive_link' },
            ],
            'Sympathomimetic Drugs (Adrenergic Agonists)': [
                { title: 'Adrenergic Agonists – Mechanism and Clinical Use',
                    url: ' ' },
                { title: 'Alpha and Beta Adrenergic Agonists',
                    url: ' ' },
            ],
            'Sympatholitic Drugs (Adrenergic Blockers)': [
                { title: 'Adrenergic Blockers – Alpha and Beta Antagonists',
                    url: ' ' },
                { title: 'Clinical Applications of Beta-Blockers',
                    url: ' ' },
            ],
            // 'Management of Heart Failure': [
            //     { title: 'Pharmacological Management of Heart Failure',
            //         url: ' ' },
            //     { title: 'Diuretics, ACE Inhibitors, and Beta-Blockers in HF',
            //         url: ' ' },
            // ],
            // 'Anti-arrhythmic Drugs': [
            //     { title: 'Classification of Antiarrhythmic Drugs',
            //         url: ' ' },
            //     { title: 'Mechanism of Action of Antiarrhythmic Agents',
            //         url: ' ' },
            // ],
            'Drugs used in Angina Treatment': [
                { title: 'Angina Part 1',
                    url: 'https://drive.google.com/file/d/1QFoedegmgAwllw1rCLa6fvX1s9TfRLuO/view?usp=drive_link' },
                { title: 'Angina Part 2',
                    url: 'https://drive.google.com/file/d/1I-_6SUCqjYQFL73krLygNEqbynGqbNH_/view?usp=drive_link' },
                { title: 'Angina Part 3',
                    url: 'https://drive.google.com/file/d/1M64G7Uy2aWbL2mAe6mXzkNZ0GAspI75B/view?usp=drive_link' },
                { title: 'Angina Part 4',
                    url: 'https://drive.google.com/file/d/1aqve7FvVPSDT2_YC27_Hl6M02EEs4zGs/view?usp=drive_link' },
                { title: 'Angina Part 5',
                    url: 'https://drive.google.com/file/d/1lTe5mHiOwKCP_9IoemJd405nu2Dqb9H8/view?usp=drive_link' },
                { title: 'Angina Part 6',
                    url: 'https://drive.google.com/file/d/1XVNomQkVWf5iHowKsfY139dOEpe7MNzk/view?usp=drive_link' },
                { title: 'Angina Part 7',
                    url: 'https://drive.google.com/file/d/1whtrEW0lFpx4BS9fWBiE30mwwvgStIAS/view?usp=drive_link' },
            ],
            'Antihypertensive Drugs': [
                { title: 'Online Class',
                    url: 'https://drive.google.com/file/d/1L11q5bG4M-ssaehJyhHgUON6Sckx9vWb/view?usp=drive_link' },
            ],
            // 'Drugs used in the treatment of Hyperlipidemia': [
            //     { title: 'Statins and Other Lipid-Lowering Drugs',
            //         url: ' ' },
            //     { title: 'Management of Hyperlipidemia – Clinical Approach',
            //         url: ' ' },
            // ],
            'Anti-asthmatic Drugs': [
                { title: 'Online Lesson',
                    url: 'https://drive.google.com/file/d/1amncQR3bnVkrxYENUw2EkbKlx2S05-8L/view?usp=drive_link' },
               
            ],
            // 'Drugs used in the Treatment of TB': [
            //     { title: 'First-Line Anti-Tubercular Drugs',
            //         url: ' ' },
            //     { title: 'Management of Tuberculosis – Drug Regimens',
            //         url: ' ' },
            // ],
            // 'Drugs used to Treat Common Cold': [
            //     { title: 'Over-the-Counter Medications for the Common Cold',
            //         url: ' ' },
            //     { title: 'Antihistamines and Decongestants',
            //         url: ' ' },
            // ],
            // 'Drugs acting on Cough': [
            //     { title: 'Antitussives and Expectorants – Pharmacology',
            //         url: ' ' },
            //     { title: 'Management of Acute and Chronic Cough',
            //         url: ' ' },
            // ],
            // 'Use of Steroids in Respiratory Disorders': [
            //     { title: 'Corticosteroids in Respiratory Medicine',
            //         url: ' ' },
            //     { title: 'Inhaled vs Systemic Corticosteroids',
            //         url: ' ' },
            // ],
            // 'Anti-fungal': [
            //     { title: 'Antifungal Drugs – Mechanisms and Clinical Use',
            //         url: ' ' },
            //     { title: 'Azoles, Echinocandins, and Polyene Antifungals',
            //         url: ' ' },
            // ],

            // ========== 2nd Year Biochemistry ==========
            'Amino Acids': [
                { title: 'Amino Acids Part 1', url: 'https://drive.google.com/file/d/1R-nINoxFjTWcyysZAf8rZ7zeWmEFde9u/view?usp=drive_link' },
                { title: 'Amino Acids Part 2', url: 'https://drive.google.com/file/d/1XykzAFbXZKH0m75ApfV2IP2Qkh_qnxqi/view?usp=drive_link' },
                { title: 'Amino Acids Part 3', url: 'https://drive.google.com/file/d/1c1EQgyzM1mYzoQ3RwsqYhLHoLOHBB8tr/view?usp=drive_link' },
                { title: 'Amino Acids Part 4', url: 'https://drive.google.com/file/d/1nzjGEpcJOhmdCimmpCJdDR8q73c-bYjA/view?usp=drive_link' },
                { title: 'Amino Acids Part 5', url: 'https://drive.google.com/file/d/1MvuY61ELNuhOEusqkob7eapo8jqpqU4D/view?usp=drive_link' },
                { title: 'Amino Acids Part 6', url: 'https://drive.google.com/file/d/111K01RMbRToU_JpRI1COSoeF_q_qBI3p/view?usp=drive_link' },
                { title: 'Amino Acid Revision', url: 'https://drive.google.com/file/d/1icgDFw96f1EakzsNrqLE9iCC1B51dok3/view?usp=drive_link' },
            ],
            'Peptides': [
                { title: 'Proteins Full Lecture',
                    url: 'https://drive.google.com/file/d/1KLdgBJS0m-SWXS0RKa7NCdpnkzuMm9Hr/view?usp=drive_link' },
                { title: 'Proteins Strucutre Lecture',
                    url: 'https://drive.google.com/file/d/1myYvQNnQ-WSBOx3gmgjWUFi30acSoC5_/view?usp=drive_link' },
            ],
            'Plasma Proteins': [
                { title: 'Plasma Proteins – Part 1',
                    url: 'https://drive.google.com/file/d/11xNBBujRtz2K-7Wrof204XYYytoq4QbK/view?usp=drivesdk' },
                { title: 'Plasma Proteins – Part 2',
                    url: 'https://drive.google.com/file/d/14pjag1MZRBIMDUoutMaUK1ztkb20TEeo/view?usp=drivesdk' },
                { title: 'Plasma Proteins – Part 3',
                    url: 'https://drive.google.com/file/d/12u5tcH4qnA2pUT9wsleT9s0MQ-kxJXfR/view?usp=drivesdk' },
                { title: 'Plasma Proteins – Part 4',
                    url: 'https://drive.google.com/file/d/1D1gOjFYJnUFc1Nfo5NtoFG0fwS033bT0/view?usp=drivesdk' },
            ],
             'Enzymes': [
                { title: 'Enzymes – Part 1', url: 'https://drive.google.com/file/d/1qroK2txUxJs94ePIQ5Kn4aHSDOesvJmT/view?usp=drivesdk' },
                { title: 'Enzymes – Part 2', url: 'https://drive.google.com/file/d/1DbulkB-V4Rw7S3l2fqQROCEcz0bXRpyi/view?usp=drivesdk' },
                { title: 'Enzymes – Part 3', url: 'https://drive.google.com/file/d/1J7G1NDeyuIP8y179LOpDQDmMcoS3oOaa/view?usp=drivesdk' },
                { title: 'Enzymes – Part 4', url: 'https://drive.google.com/file/d/1OyD1PWpGNvWcPM6oc_Od3SrgUy6KgWkL/view?usp=drivesdk' },
                { title: 'Enzymes – Part 5', url: 'https://drive.google.com/file/d/1ahN1uVJ52Ykv3RnfdBHkpawo1rcVFfbC/view?usp=drivesdk' },
                { title: 'Enzymes – Part 6', url: 'https://drive.google.com/file/d/1PhO7JjmTVbTgs4tcqCdtw_DPeBmLMmLW/view?usp=drivesdk' },
                { title: 'Enzymes – Part 7', url: 'https://drive.google.com/file/d/1__bsewzhP0iIbVTRVbZMXd3BntO3If7c/view?usp=drivesdk' },
                { title: 'Enzymes – Part 8', url: 'https://drive.google.com/file/d/1V4QeKtehCvuq-N3pzHEZKakhfn0tMZAb/view?usp=drivesdk' },
                { title: 'Enzymes – Part 9', url: 'https://drive.google.com/file/d/1ddbs0Xw19XloTjEsbh6UBy37qRGJXPuD/view?usp=drivesdk' },
                { title: 'Enzymes – Part 10', url: 'https://drive.google.com/file/d/1RizRXtJlHAWVoI2geoC0mDWEsmnP_uSv/view?usp=drivesdk' },
                { title: 'Enzymes – Part 11', url: 'https://drive.google.com/file/d/1uI1s5SngL6oW6SV-UXXjxvt_UXys1Ih9/view?usp=drivesdk' }
            ],
                 'Heamoglobin': [
                { title: 'Hemoglobin Lesson',
                    url: 'https://drive.google.com/file/d/1pgG_XMonYImXymtBOv2kMrenPfeYQdDH/view?usp=drivesdk' },
            ],
            'Carbohydrates': [
                { title: 'Carbohydrates Lesson',
                    url: 'https://drive.google.com/file/d/19jPzWapqgjk47vWWoaeJNewXCTuvvonW/view?usp=drivesdk' },
            ],
            'Lipids': [
                { title: 'Lipids Part 1',
                    url: 'https://drive.google.com/file/d/1qs5wYHggPN5W8y0gZe8o228EQkX5l06U/view?usp=drivesdk' },
                { title: 'Lipid Part 2',
                    url: 'https://drive.google.com/file/d/1GDvUwaPRSQHp38O4VQofcvOc-O6udjXE/view?usp=drivesdk' },
            ],

            'Introduction to Endocrine System': [
                { title: 'Introduction to Endocrine Part 1', url: 'https://youtu.be/_0-dc-SO_Kw?si=OBjnbZhRX3iJugcQ' },
            ],
            'Thyroid Gland': [
                { title: 'Thyroid Hormone Synthesis',
                    url: ' ' },
                { title: 'Action of Thyroid Hormones',
                    url: ' ' },
                { title: 'Thyroid Disorders', url: ' ' },
            ],
             'ADH': [
                { title: 'ADH Lesson', url: 'https://drive.google.com/file/d/1OwaOrOan5a-7-jOfVUxv_xsDuhkIZgL8/view?usp=drivesdk' },
            ],
             'Parathyroid Gland': [
                { title: 'Parathyroid Gland Lesson', url: 'https://drive.google.com/file/d/19vdQ87zj-89iFrWEaYIZDDi7IXatf1AR/view?usp=drivesdk' },
            ],
            'Renal Function, Anatomy and Blood Flow': [
                { title: 'Renal Anatomy', url: 'https://drive.google.com/file/d/1Lg-b2ULZ-UZx2-YTI6pBKKHrx-b9iZcN/view?usp=drive_link' },
            ],
            'Mechanism of Urine Formation': [
                { title: 'Urine Formation', url: 'https://drive.google.com/file/d/1yaqs7_lyRmMHriEybqO8YpHErdNrUhgj/view?usp=drive_link' },
            ],
            'Energy Metabolism and Nutrition': [
                { title: 'Protein Sparing Effect', url: ' ' },
                { title: 'Recommended Dietary Allowance',
                    url: ' ' },
                { title: 'Protein Quality', url: ' ' },
                { title: 'Total Energy Requirement', url: ' ' },
                { title: 'Specific Dynamic Action (SDA)',
                    url: ' ' },
                { title: 'Respiratory Quotient', url: ' ' },
                { title: 'Overnutrition', url: ' ' },
            ],
            'Fat Soluble Vitamins': [
                { title: 'Vitamin A Part 1', url: ' ' },
                { title: 'Vitamin A Part 2', url: ' ' },
                { title: 'Vitamin A Part 3', url: ' ' },
                { title: 'Vitamin A Part 4', url: ' ' },
                { title: 'Vitamin D', url: ' ' },
                { title: 'Vitamin E', url: ' ' },
                { title: 'Vitamin K', url: ' ' },
            ],
            'Micronutrients and Vitamins': [
                { title: 'Vitamin B1', url: ' ' },
                { title: 'Vitamin B2', url: ' ' },
                { title: 'Vitamin B3', url: ' ' },
                { title: 'Vitamin B5', url: ' ' },
                { title: 'Vitamin B6', url: ' ' },
                { title: 'Vitamin B7', url: ' ' },
                { title: 'Vitamin B9', url: ' ' },
                { title: 'Vitamin B12', url: ' ' },
                { title: 'Vitamin C', url: ' ' },
            ],

            // ========== 3rd Year Biochemistry ==========
            'Overview of metabolism (metabolic pathways)': [
                { title: 'Metabolic Pathways – An Overview',
                    url: ' ' },
                { title: 'Integration of Metabolic Pathways',
                    url: ' ' },
            ],
            'Biological Oxidation: ETC & oxidative phosphorylation': [
                { title: 'Electron Transport Chain and Oxidative Phosphorylation',
                    url: ' ' },
                { title: 'ATP Synthesis and Regulation',
                    url: ' ' },
            ],
            'Carbohydrate metabolism: Glycolysis': [
                { title: 'Glycolysis – Steps and Regulation',
                    url: ' ' },
                { title: 'Clinical Correlates of Glycolysis',
                    url: ' ' },
            ],
            'Pentose phosphate pathway': [
                { title: 'Pentose Phosphate Pathway – NADPH and Ribose',
                    url: ' ' },
                { title: 'Clinical Significance of the Pentose Phosphate Pathway',
                    url: ' ' },
            ],
            'TCA cycle (krebs cycle)': [
                { title: 'Class Notes', url: ' ' },
                { title: 'ToToZ Notes', url: ' ' },
            ],
            'Carbohydrate metabolism: Galactose and Fructose': [
                { title: 'Galactose and Fructose Metabolism',
                    url: ' ' },
                { title: 'Inborn Errors of Galactose and Fructose Metabolism',
                    url: ' ' },
            ],
            'Gluconeogenesis': [
                { title: 'Gluconeogenesis – Pathway and Regulation',
                    url: ' ' },
                { title: 'Substrates and Hormonal Control of Gluconeogenesis',
                    url: ' ' },
            ],
            'Blood glucose homeostasis': [
                { title: 'Blood Glucose Homeostasis – Insulin and Glucagon',
                    url: ' ' },
                { title: 'Diabetes Mellitus – Pathophysiology and Management',
                    url: ' ' },
            ],
            'Alcohol metabolism': [
                { title: 'Alcohol Metabolism – Ethanol to Acetate',
                    url: ' ' },
                { title: 'Clinical Consequences of Alcohol Metabolism',
                    url: ' ' },
            ],
            'Uronic acid pathway': [
                { title: 'Uronic Acid Pathway – Glucuronic Acid Synthesis',
                    url: ' ' },
                { title: 'Role of Glucuronic Acid in Detoxification',
                    url: ' ' },
            ],
            'Glycogen metabolism': [
                { title: 'Glycogenesis and Glycogenolysis',
                    url: ' ' },
                { title: 'Regulation of Glycogen Metabolism',
                    url: ' ' },
            ],

            // ========== 3rd Year Public Health ==========
            'Introduction and types of variables': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Tables and graphs': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Measures of central tendecy': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Measures of spread': [
                { title: 'Class Notes', url: ' ' },
            ],
            'probabilities': [
                { title: 'Class Notes', url: ' ' },
            ],
            'normal distribution': [
                { title: 'Class Notes', url: ' ' },
            ],
            'significance testing': [
                { title: 'Class Notes', url: ' ' },
            ],
            'z test for one population': [
                { title: 'Class Notes', url: ' ' },
            ],
            'z test for two independent populations': [
                { title: 'Class Notes', url: ' ' },
            ],
            't test for one sample': [
                { title: 'Class Notes', url: ' ' },
            ],
            't test for two samples': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Pearson product moment corraltion coefficinet': [
                { title: 'Class Notes', url: ' ' },
            ],
            'simple linear regression': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Intorduction to research': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Research Objectives': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Literature Review': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Referencing and citations': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Sampling techniques': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Study designs': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Sample Size Determination': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Data analysis and ethics': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Using Mendeley Referencing': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Introduction to Epidemiology': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Frequency Measures used in Epidemiology 2023': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Overview of study designs I': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Measures of association': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Overview of study designs II': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Concept of cause': [
                { title: 'Class Notes', url: ' ' },
            ],
            'Principles_Terms_and_Concerpts_of_Infectious_Diseases_Epidemiology': [
                { title: 'Class Notes', url: ' ' }
            ],
            'Natural_History_of_Disease_&_Concerpts_of_Disease_Prevention': [
                { title: 'Class Notes', url: ' ' }
            ],
            'Immunisation & Vaccination': [
                { title: 'Class Notes', url: ' ' }
            ],

            // ========== 4th Year Surgery ==========
            'PUD, GERD & Gastritis': [
                { title: 'Peptic Ulcer Disease – Pathophysiology and Management',
                    url: ' ' },
                { title: 'GERD and Gastritis – Clinical Approach',
                    url: ' ' },
            ],
            'Acute Appendicitis': [
                { title: 'Acute Appendicitis – Presentation and Diagnosis',
                    url: ' ' },
                { title: 'Management of Appendicitis – Surgical and Medical',
                    url: ' ' },
            ],
            'GIT Bleeding': [
                { title: 'Gastrointestinal Bleeding – Causes and Management',
                    url: ' ' },
                { title: 'Upper vs Lower GI Bleeding – Clinical Approach',
                    url: ' ' },
            ],
            'Abdominal Trauma': [
                { title: 'Abdominal Trauma – Assessment and Management',
                    url: ' ' },
                { title: 'Blunt vs Penetrating Abdominal Trauma',
                    url: ' ' },
            ],
            'Gall Bladder & Billiary Tree': [
                { title: 'Gallbladder and Biliary Tree – Anatomy and Pathology',
                    url: ' ' },
                { title: 'Cholecystitis and Cholangitis – Clinical Management',
                    url: ' ' },
            ],
            'Intestinal Obstruction by Dr. Mwila': [
                { title: 'Intestinal Obstruction – Pathophysiology and Diagnosis',
                    url: ' ' },
                { title: 'Management of Small and Large Bowel Obstruction',
                    url: ' ' },
            ],
            'Intestinal Obstruction by Dr. Mulenga': [
                { title: 'Intestinal Obstruction – Surgical Perspectives',
                    url: ' ' },
                { title: 'Complications and Prognosis of Intestinal Obstruction',
                    url: ' ' },
            ],
            'Gastric Cancers': [
                { title: 'Gastric Cancer – Epidemiology and Pathogenesis',
                    url: ' ' },
                { title: 'Surgical Management of Gastric Cancer',
                    url: ' ' },
            ],
            'Esophageal Cancers': [
                { title: 'Esophageal Cancer – Risk Factors and Diagnosis',
                    url: ' ' },
                { title: 'Management of Esophageal Cancer – Surgical and Medical',
                    url: ' ' },
            ],
            'Anal Pain': [
                { title: 'Anal Pain – Differential Diagnosis',
                    url: ' ' },
                { title: 'Hemorrhoids, Fissures, and Abscesses',
                    url: ' ' },
            ],
            'Pancreatitis': [
                { title: 'Acute Pancreatitis – Pathophysiology and Management',
                    url: ' ' },
                { title: 'Chronic Pancreatitis – Complications and Treatment',
                    url: ' ' },
            ],
            'Groin Hernia': [
                { title: 'Groin Hernias – Inguinal and Femoral',
                    url: ' ' },
                { title: 'Surgical Repair of Groin Hernias',
                    url: ' ' },
            ],
            'Ventral Hernia': [
                { title: 'Ventral Hernias – Causes and Types',
                    url: ' ' },
                { title: 'Management of Ventral Hernias – Surgical Options',
                    url: ' ' },
            ],
            'Venous Diseases': [
                { title: 'Venous Diseases – Varicose Veins and Deep Vein Thrombosis',
                    url: ' ' },
                { title: 'Management of Venous Insufficiency',
                    url: ' ' },
            ],
            'Peripheral Vascular Diseases': [
                { title: 'Peripheral Vascular Disease – Pathophysiology',
                    url: ' ' },
                { title: 'Management of PVD – Medical and Surgical',
                    url: ' ' },
            ],
            'Surviving Sepsis': [
                { title: 'Sepsis – Pathophysiology and Early Recognition',
                    url: ' ' },
                { title: 'Surviving Sepsis Guidelines – Clinical Approach',
                    url: ' ' },
            ],
            'Fluid & Electrolytes': [
                { title: 'Fluid and Electrolyte Balance – Physiology',
                    url: ' ' },
                { title: 'Management of Electrolyte Imbalances in Surgery',
                    url: ' ' },
            ],
            'Septic Arthritis': [
                { title: 'Septic Arthritis – Diagnosis and Management',
                    url: ' ' },
                { title: 'Surgical Drainage and Antibiotic Therapy',
                    url: ' ' },
            ],
            'Fractures': [
                { title: 'Fractures – Classification and Management',
                    url: ' ' },
                { title: 'Principles of Fracture Fixation',
                    url: ' ' },
            ],
            'Surgical Soft Tissue Infection': [
                { title: 'Surgical Soft Tissue Infections – Classification',
                    url: ' ' },
                { title: 'Necrotizing Fasciitis and Gas Gangrene',
                    url: ' ' },
            ],
            'Joint Dislocations': [
                { title: 'Joint Dislocations – Diagnosis and Management',
                    url: ' ' },
                { title: 'Reduction Techniques for Common Dislocations',
                    url: ' ' },
            ],
            'Osteomyelytis': [
                { title: 'Osteomyelitis – Pathophysiology and Diagnosis',
                    url: ' ' },
                { title: 'Surgical and Medical Management of Osteomyelitis',
                    url: ' ' },
            ],
            'Neurological  Examination': [
                { title: 'Neurological Examination – A Systematic Approach',
                    url: ' ' },
                { title: 'Neurological Assessment in Surgical Patients',
                    url: ' ' },
            ],
            'Approach to Thoracic Chest Trauma': [
                { title: 'Thoracic Trauma – Assessment and Management',
                    url: ' ' },
                { title: 'Chest Tube Insertion and Emergency Thoracotomy',
                    url: ' ' },
            ],
            'Burns': [
                { title: 'Burn Injuries – Assessment and Classification',
                    url: ' ' },
                { title: 'Surgical Management of Burns',
                    url: ' ' },
            ],
            'Diabetic Foot': [
                { title: 'Diabetic Foot – Pathophysiology and Assessment',
                    url: ' ' },
                { title: 'Surgical Management of Diabetic Foot Complications',
                    url: ' ' },
            ],
            'Breast Cancer': [
                { title: 'Breast Cancer – Epidemiology and Risk Factors',
                    url: ' ' },
                { title: 'Surgical Management of Breast Cancer',
                    url: ' ' },
            ],
            'Thyroid Cancers': [
                { title: 'Thyroid Cancer – Diagnosis and Management',
                    url: ' ' },
                { title: 'Surgical Approaches to Thyroid Malignancy',
                    url: ' ' },
            ],
            'Testicular Swelling': [
                { title: 'Testicular Swelling – Differential Diagnosis',
                    url: ' ' },
                { title: 'Management of Testicular Tumors and Hydrocele',
                    url: ' ' },
            ],
            'Prostate Cancer': [
                { title: 'Prostate Cancer – Epidemiology and Diagnosis',
                    url: ' ' },
                { title: 'Surgical Management of Prostate Cancer',
                    url: ' ' },
            ],
            'Benign Breast Changes': [
                { title: 'Benign Breast Conditions – Classification',
                    url: ' ' },
                { title: 'Fibrocystic Disease and Fibroadenoma',
                    url: ' ' },
            ],
            'BPH': [
                { title: 'Benign Prostatic Hyperplasia – Pathophysiology',
                    url: ' ' },
                { title: 'Management of BPH – Medical and Surgical',
                    url: ' ' },
            ],
            'UTI & Urethritis': [
                { title: 'Urinary Tract Infections and Urethritis',
                    url: ' ' },
                { title: 'Antibiotic Management of UTIs',
                    url: ' ' },
            ],
            'Site A: Cardiac Rehab': [
                { title: 'Cardiac Rehabilitation Programs at NTH',
                    url: ' ' },
            ],
            'Site A: COPD Care': [
                { title: 'COPD Care and Management at NTH',
                    url: ' ' },
            ],
            'Site A: Asthma Protocol': [
                { title: 'Asthma Management Protocol at NTH',
                    url: ' ' },
            ],
            'Site A: Pneumonia Treatment': [
                { title: 'Pneumonia Treatment Guidelines at NTH',
                    url: ' ' },
            ],
            'Site A: AKI Protocol': [
                { title: 'AKI Management Protocol at NTH',
                    url: ' ' },
            ],
            'Site A: CKD Management': [
                { title: 'CKD Management at NTH – A Comprehensive Approach',
                    url: ' ' },
            ],
            'Site A: Dialysis Access': [
                { title: 'Dialysis Access – AV Fistula and Catheters at NTH',
                    url: ' ' },
            ],
            'Site B: HF Guidelines': [
                { title: 'Heart Failure Guidelines at Kitwe Teaching Hospital',
                    url: ' ' },
            ],
            'Site B: EP Studies': [
                { title: 'Electrophysiology Studies at Site B',
                    url: ' ' },
            ],
            'Site B: Device Therapy': [
                { title: 'Device Therapy for Heart Failure at Site B',
                    url: ' ' },
            ],
            'Site B: Open Appendectomy': [
                { title: 'Open Appendectomy Technique at Site B',
                    url: ' ' },
            ],
            'Site B: Complicated Cholecystitis': [
                { title: 'Management of Complicated Cholecystitis at Site B',
                    url: ' ' },
            ],
            'Site B: Bowel Obstruction': [
                { title: 'Bowel Obstruction Management at Site B',
                    url: ' ' },
            ],
            'Site C: Community HF': [
                { title: 'Community Heart Failure Care at Site C',
                    url: ' ' },
            ],
            'Site C: Telemedicine': [
                { title: 'Telemedicine in Cardiology at Site C',
                    url: ' ' },
            ],
            'Site C: Home Care': [
                { title: 'Home Care for Heart Failure Patients at Site C',
                    url: ' ' },
            ],
            'Site C: Day Surgery': [
                { title: 'Day Surgery Procedures at Site C',
                    url: ' ' },
            ],
            'Site A: Sepsis Protocol': [
                { title: 'Sepsis Management Protocol at NTH – Advanced',
                    url: ' ' },
            ],
            'Site A: ARDS Management': [
                { title: 'ARDS Management at NTH – Advanced Critical Care',
                    url: ' ' },
            ],
            'Site B: Sepsis Management': [
                { title: 'Sepsis Management at Kitwe – Advanced',
                    url: ' ' },
            ],
            'Site B: ARDS Protocol': [
                { title: 'ARDS Protocol at Site B – Advanced',
                    url: ' ' },
            ],
            'Site C: Community Critical Care': [
                { title: 'Community Critical Care at Site C – Advanced',
                    url: ' ' },
            ],
            'Site C: Sepsis Care': [
                { title: 'Sepsis Care in Community Settings at Site C',
                    url: ' ' },
            ],
            'Heart Failure': [
                { title: 'Heart Failure – Pathophysiology and Treatment',
                    url: ' ' },
                { title: 'Heart Failure – Clinical Case Discussions',
                    url: ' ' },
            ],
            'Arrhythmias': [
                { title: 'Arrhythmias – Mechanisms and Management',
                    url: ' ' },
                { title: 'Atrial Fibrillation – Diagnosis and Treatment',
                    url: ' ' },
            ],
            'Ischemic Heart Disease': [
                { title: 'Ischemic Heart Disease – Pathophysiology',
                    url: ' ' },
                { title: 'Acute Coronary Syndrome – Management',
                    url: ' ' },
            ],
            'COPD': [
                { title: 'COPD – Diagnosis and Management',
                    url: ' ' },
                { title: 'COPD Exacerbations – Management Protocol',
                    url: ' ' },
            ],
            'Asthma': [
                { title: 'Asthma – Pathophysiology and Treatment',
                    url: ' ' },
                { title: 'Acute Asthma Management – Clinical Approach',
                    url: ' ' },
            ],
            'Pneumonia': [
                { title: 'Pneumonia – Community-Acquired and Hospital-Acquired',
                    url: ' ' },
                { title: 'Pneumonia Treatment – Antibiotic Guidelines',
                    url: ' ' },
            ],
            'AKI': [
                { title: 'Acute Kidney Injury – Diagnosis and Management',
                    url: ' ' },
                { title: 'AKI – Clinical Case Presentations',
                    url: ' ' },
            ],
            'CKD': [
                { title: 'Chronic Kidney Disease – Staging and Management',
                    url: ' ' },
                { title: 'CKD Complications – Anemia, Bone Disease, and Electrolytes',
                    url: ' ' },
            ],
            'Glomerular Diseases': [
                { title: 'Glomerular Diseases – Pathophysiology and Diagnosis',
                    url: ' ' },
                { title: 'Nephrotic vs Nephritic Syndromes',
                    url: ' ' },
            ],
            'Upper limb Osteology': [
                { title: 'Overview of Bones of the Upper Limb', url: 'video.html?topic=overview_upper_bones' },
                { title: 'Carpal Bones', url: 'video.html?topic=carpal_bones' },
                { title: 'Metacarpal Bones', url: 'video.html?topic=metacarpal_bones' },
                { title: 'Bones of the Hand', url: 'video.html?topic=hand_bones' },
                { title: 'Phalanges', url: 'video.html?topic=phalanges' },
                { title: 'Radius & Ulna', url: 'video.html?topic=radius_ulna' },
                { title: 'Scapula & Humerus', url: 'video.html?topic=scapula_humerus' },
            ],
            'Forearm': [
                { title: 'Anterior Forearm', url: 'video.html?topic=anterior_forearm' },
                { title: 'Cubital Fossa', url: 'video.html?topic=cubital_fossa' },
                { title: 'Posterior Forearm', url: 'video.html?topic=posterior_forearm' },
            ],
            'Arm and Shoulder': [
                { title: 'Arm Muscles', url: 'video.html?topic=arm_muscles' },
                { title: 'Rotator Cuff', url: 'video.html?topic=rotator_cuff' },
                { title: 'Shoulder Muscles', url: 'video.html?topic=shoulder_muscles' },
            ],
            'Hand': [
                { title: 'Anatomic Snuffbox', url: 'video.html?topic=anatomic_snuffbox' },
                { title: 'Hand Muscles', url: 'video.html?topic=hand_muscles' },
                { title: 'Metacarpal Muscles', url: 'video.html?topic=metacarpal_muscles' },
            ],
            'Upper limb Neurovasculature': [
                { title: 'Arteries of the Upper Limb', url: 'video.html?topic=arteries_upper_limb' },
                { title: 'Axillary Artery', url: 'video.html?topic=axillary_artery' },
                { title: 'Brachial Plexus', url: 'video.html?topic=brachial_plexus' },
                { title: 'Elbow & Forearm', url: 'video.html?topic=elbow_forearm' },
                { title: 'Hand Neurovasculature', url: 'video.html?topic=hand_neurovasculature' },
                { title: 'Main Nerves', url: 'video.html?topic=main_nerves' },
                { title: 'Median Nerve', url: 'video.html?topic=median_nerve' },
                { title: 'Musculocutaneous Nerve', url: 'video.html?topic=musculocutaneous_nerve' },
                { title: 'Radial Nerve', url: 'video.html?topic=radial_nerve' },
                { title: 'Upper Arm Neurovasculature', url: 'video.html?topic=upper_arm_neurovasculature' },
                { title: 'Veins', url: 'video.html?topic=veins_lowerlimb' },
            ],
            'Foot': [
                { title: 'Central Plantar', url: 'video.html?topic=central_planter' },
                { title: 'Central Sole', url: 'video.html?topic=central_sole' },
                { title: 'Dorsum Muscles', url: 'video.html?topic=dorsum_muscles' },
                { title: 'Lateral Plantar', url: 'video.html?topic=lateral_planter' },
                { title: 'Lateral Sole', url: 'video.html?topic=lateral_sole' },
                { title: 'Lumbrical Muscles', url: 'video.html?topic=lumbrical_muscles' },
                { title: 'Medial Plantar', url: 'video.html?topic=medial_planter' },
                { title: 'Medial Sole', url: 'video.html?topic=medial_sole' },
                { title: 'Overall Foot Muscles', url: 'video.html?topic=overall_foot_muscles' },
            ],
            'Leg': [
                { title: 'Anterior-Lateral Leg', url: 'video.html?topic=anterior_lateral_leg' },
                { title: 'Posterior Leg', url: 'video.html?topic=posterior_leg' },
            ],
            'Thigh': [ 
                { title: 'Adductor Canal', url: 'video.html?topic=adductor_canal' },
                { title: 'Anterior Thigh', url: 'video.html?topic=anterior_thigh' },
                { title: 'Medial Thigh', url: 'video.html?topic=medial_thigh' },
                { title: 'Overall Thigh Muscles', url: 'video.html?topic=overall_thigh_muscles' },
                { title: 'Posterior Thigh', url: 'video.html?topic=posterior_thigh' },
            ],
            'Lower Limb Osteology': [
                { title: 'Bones of the Foot', url: 'video.html?topic=bones_foot' },
                { title: 'Bones of the Leg', url: 'video.html?topic=bones_leg' },
                { title: 'Femur & Hip', url: 'video.html?topic=femur' },
                { title: 'Osteology Overview', url: 'video.html?topic=osteology_overview_lowerlimb' },
            ],
            'Lower Limb Neurovasculature': [
                { title: 'Femoral Artery', url: 'video.html?topic=femoral_arteries' },
                { title: 'Lower Extremity Arteries', url: 'video.html?topic=lower_extremity_arteries' },
                { title: 'Foot Supply', url: 'video.html?topic=foot_supply' },
                { title: 'Iliohypogastric Nerve', url: 'video.html?topic=iliohypogastric_nerve' },
                { title: 'Ilioinguinal Nerve', url: 'video.html?topic=ilioinguinal_nerve' },
                { title: 'Lower Leg Supply', url: 'video.html?topic=lower_leg_supply' },
                { title: 'Nerves_lowerlimb', url: 'video.html?topic=nerves_lowerlimb' },
                { title: 'Veins_lowerlimb', url: 'video.html?topic=veins_lowerlimb' },
            ],
        };

        // ---- AUDIO DATA: maps topic names to an array of audio objects ----
        const audioData = {
            'Peptides': [
                { title: 'Peptides Audio Notes', url: 'https://drive.google.com/file/d/1a1sW4oYfs-ADBb_o9MviOkoT5_ulupa_/view?usp=drive_link' },
            ],
            'Overview of metabolism (metabolic pathways)': [
                { title: 'Intro to Metabolism Audio Lesson', url: 'https://drive.google.com/file/d/1EiMqw3CYl49qeTzQay7b9ZYsnRefRAVl/view?usp=drive_link' },
            ],
            'Peptides': [
                { title: 'Amino Acid Derivatives Audio Notes', url: 'https://drive.google.com/file/d/1a1sW4oYfs-ADBb_o9MviOkoT5_ulupa_/view?usp=drive_link' },
            ],
            'Female Reproductive System Pathology': [
                { title: 'Female Reproductive System', url: 'https://drive.google.com/file/d/1O9oOuBCW7qKzp4Rkl5LD3602CzLzDCFg/view?usp=drive_link' },
                { title: 'Ovary', url: 'https://drive.google.com/file/d/1e59tayeXDbXDvBTFFuabfLDdA9YpaiA-/view?usp=drive_link' },
                { title: 'Endometrium', url: 'https://drive.google.com/file/d/1W5KkOv23WTxuHdYpkSDhpEkGF-n9bKC_/view?usp=drive_link' },
                { title: 'Ovary', url: 'https://drive.google.com/file/d/1e59tayeXDbXDvBTFFuabfLDdA9YpaiA-/view?usp=drive_link' },
                { title: 'Ovarian Tumors', url: 'https://drive.google.com/file/d/1jiHr388GvYT2xaDCP_l_b8rvl2okJBky/view?usp=drive_link' },
                { title: 'Breast Pathology', url: 'https://drive.google.com/file/d/1qbdYMBmkZtTokMt3Sybep1DgUv5ioKY-/view?usp=drive_link' },
                { title: 'Breast Lesions', url: 'https://drive.google.com/file/d/1Gt-27A4-fn0sgUqKL8eXTFxKH2Sm0Dq9/view?usp=drive_link' },
                { title: 'Gestational Pathology', url: 'https://drive.google.com/file/d/1CW-igmqPoVzLH7sw-uccCaL8jmgvbbiK/view?usp=drive_link' },
            ],
            'Disorders of the Male Reproductive System': [
                { title: 'Male Reproductive Syst Audio Notes', url: 'https://drive.google.com/file/d/1mT1RMSmoMw7rrIgM6BgtSjXntdyhkAWM/view?usp=drive_link' },
            ],
            'Peptides': [
                { title: 'Amino Acid Derivatives Audio Notes', url: 'https://drive.google.com/file/d/1a1sW4oYfs-ADBb_o9MviOkoT5_ulupa_/view?usp=drive_link' },
            ],
            'Peptides': [
                { title: 'Amino Acid Derivatives Audio Notes', url: 'https://drive.google.com/file/d/1a1sW4oYfs-ADBb_o9MviOkoT5_ulupa_/view?usp=drive_link' },
            ],
            'Peptides': [
                { title: 'Amino Acid Derivatives Audio Notes', url: 'https://drive.google.com/file/d/1a1sW4oYfs-ADBb_o9MviOkoT5_ulupa_/view?usp=drive_link' },
            ],
            'Peptides': [
                { title: 'Amino Acid Derivatives Audio Notes', url: 'https://drive.google.com/file/d/1a1sW4oYfs-ADBb_o9MviOkoT5_ulupa_/view?usp=drive_link' },
            ],

            'Microscopy and Cell': [
                { title: 'Microscopy Audio Notes', url: 'https://drive.google.com/file/d/16EkIOJObN6A2Fnxw87BQJKR5sNKoUjfK/view?usp=drive_link' },
            ],

            'Introduction to Bacteriology': [
                { title: 'Bacteriology Audio Notes', url: 'https://drive.google.com/file/d/1HnfJkHDlSLIZvWhhFICVCc5zsTn6VfJ2/view?usp=drive_link' },
            ],

             'Thyroid Gland': [
                { title: 'Thyroid Gland Audio', url: 'https://drive.google.com/file/d/1di3dbO6GJ_XkPoP983wyIO_7X0ylzF-4/view?usp=drivesdk' },
            ],
             'Growth Hormone': [
                { title: 'Growth Hormone Audio', url: 'https://drive.google.com/file/d/1-cJU5XZQ4Fq941SB8xCWug2tOKqNIS1f/view?usp=drivesdk' },
            ],
             'ADH': [
                { title: 'ADH Audio', url: 'https://drive.google.com/file/d/1pzRUO_M2KUUp3G7QZu8x2-StJXhqYG3K/view?usp=drivesdk' },
            ],
            'Mechanism of Urine Formation': [
                { title: 'Audio Lecture',
                    url: 'https://drive.google.com/file/d/10mXt_orOdy18XyuIjVDucKmbk2fbcMPY/view?usp=drive_link' },
            ],
            'Renal Function, Anatomy and Blood Flow': [
                { title: 'Audio Lecture',
                    url: 'https://drive.google.com/file/d/1ZKYYCNky8AOZw8G-tDMBZG7aFvdhJUse/view?usp=drive_link' },
            ],
            'Concentration, Dilution and Acidification': [
                { title: 'Audio Lecture',
                    url: 'https://drive.google.com/file/d/160ARR6zy0wzjlI1H4pBhnOlZkmQ7IBmP/view?usp=drive_link' },
            ],
            'Acid-Base Balance': [
                { title: 'Audio Lecture',
                    url: 'https://drive.google.com/file/d/1u8SStbNjXHRadq2wXhF8tJ5MIFIceom2/view?usp=drive_link' },
            ],
            'Physiology of Micturation': [
                { title: 'Audio Lecture',
                    url: 'https://drive.google.com/file/d/1BGzU2XfZ-dTtIzSWgf1abftBF4Wx4FGV/view?usp=drive_link' },
            ],
            'Common Terminologies Used in Pharmacology': [
                { title: 'Pharmacology Terms – Audio Lecture',
                    url: 'https://drive.google.com/file/d/1kvnbKUYuoTevA5t30hUreEFOSGWZD2LO/view?usp=drive_link' },
            ],
            'Membrane Transport and Absoprtion': [
                { title: 'Membrane Transport – Audio Notes',
                    url: 'https://drive.google.com/file/d/1audio_membrane/view?usp=drive_link' },
            ],
            'Drug Distribution': [
                { title: 'Drug Distribution – Audio Summary',
                    url: 'https://drive.google.com/file/d/1audio_distribution/view?usp=drive_link' },
            ],
            'Drugs affecting fertility and reproduction': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1kvnbKUYuoTevA5t30hUreEFOSGWZD2LO/view?usp=drive_link' }
            ],
            'Drugs used in Infertility and Management of cancer related to the reproductive system': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1YUiU76N9tvv2W0i75ITghI1m9IKF0Xx4/view?usp=drive_link' }
            ],
            'Tocolytics and oxytocic drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1AmvBnv9j0uTzM3dIPh-EZNS_0J14fTJ8/view?usp=drive_link' }
            ],
            'Adrenal steroids and related drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1MaoIfd7xbiV6REdGTSXJAtaTxJ3AIUMG/view?usp=drive_link' }
            ],
            'Anti - diabetic drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1j2BVFrTKAvBpbqXo_lnSUNSoZTBWGNTH/view?usp=drive_link' }
            ],
            'Thyroid drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1t6KNozI9W072WbcMU4pAz0YwJGL1H5S3/view?usp=drive_link' }
            ],
            'Rheumatoid arthritic drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1rdntvzQY5bW-siiPzAslMPvYbKn9AaFT/view?usp=drive_link' }
            ],
            'Anti-Gout drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1WcpFCqvMLl3lYDhgNDGl6Gi2k7GW8or_/view?usp=drive_link' }
            ],
            'Principles of chemotherapy': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1s1ZUSkhNPWt_iZVmYvQyBAD7y5w17p3e/view?usp=drive_link' }
            ],
            'Anti-bacterial drugs (cell wall & protein synthesis inhibitors)': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1t4Y71KpdMH6GLET85DIFgH1vYsu-t3IE/view?usp=drive_link' }
            ],
            'Anti-bacterial drugs (anti-folate)': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1bIsV9dJyOBWl9QxvteNsZVehQ_K7zCOb/view?usp=drive_link' }
            ],
            'Anti-bacterial drugs (Quinolone)': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1vsSrwho9PRYaWmi9GVFv5FS2LGMujLus/view?usp=drive_link' }
            ],
            'Anti-mycobacterial drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1rLa9Z-epZuks9Cf4uJy4i8bgghhTA5gE/view?usp=drive_link' }
            ],
            'Anti-fungal drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/16Roc52y3nysRuGKSt36qj_A6T1DEz4Xw/view?usp=drive_link' }
            ],
            'Antiretroviral': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1nP9AyyLTnCGZcYZgg6OacVHliEQA4L9P/view?usp=drive_link' }
            ],
            'antiviral': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1f3wJ0UxF9RzkF_4OLVMcIp3Eww-oIx5H/view?usp=drive_link' }
            ],
            'drugs used in parkinsons': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1BTqYD2CEhf2Doz8FMrdL0zq2_3CD2KSs/view?usp=drive_link' }
            ],
            'Antidepressants': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1DS1oUtMLp3qvXYLJHU7wFMcS-TTVnwNK/view?usp=drive_link' }
            ],
            'drugs used in epilepsy': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1qaLEx8PAkOPolDEt9phhfN595zNTjykc/view?usp=drive_link' }
            ],
            'anesthetic drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1Q_QJVbkTfJ0idx-ZCEBgKAL1ELrPcH3i/view?usp=drive_link' }
            ],
            'antipsychotics': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1RNl9eMJhpf9T_D4zRhCXQvX891lrBhQZ/view?usp=drive_link' }
            ],
            'Introduction to Epidemiology': [
                { title: 'Epidemiology Intro – Audio',
                    url: 'https://drive.google.com/file/d/1audio_epi_intro/view?usp=drive_link' },
            ],
            'Measures of association': [
                { title: 'Measures of Association – Audio',
                    url: 'https://drive.google.com/file/d/1audio_association/view?usp=drive_link' },
            ],
            'Acute Appendicitis': [
                { title: 'Appendicitis – Audio Lecture',
                    url: 'https://drive.google.com/file/d/1audio_appendicitis/view?usp=drive_link' },
            ],
            'GIT Bleeding': [
                { title: 'GIT Bleeding – Audio Summary',
                    url: 'https://drive.google.com/file/d/1audio_git_bleeding/view?usp=drive_link' },
            ],
            'Diagnosis of Labour and Normal Labour': [
                { title: 'Labour Diagnosis – Audio',
                    url: 'https://drive.google.com/file/d/1audio_labour/view?usp=drive_link' },
            ],
            'Postpartum Haemorrhage': [
                { title: 'PPH – Audio Lecture',
                    url: 'https://drive.google.com/file/d/1audio_pph/view?usp=drive_link' },
            ],
        };

        // ---- DOCUME,NT DATA: maps topic names to an array of document objects ----
const docData = { 


    'Histological Techniques': [
        { title: 'diFiores Atlas of Histology', url: 'https://drive.google.com/file/d/1lRAQW66GRXgLE4qRjdV_rhXRWI1p-N89/view?usp=drive_link' },
        { title: 'Junqueiras Basic Histology', url: 'https://drive.google.com/file/d/14yzC6K6KiwaKwXIf0F8SuizVBGJ5wMaj/view?usp=drive_link' },
        { title: 'Photographic Atlas of Histology', url: 'https://drive.google.com/file/d/1Afwv75rj8dVsj6xSrJIlWUwIEeic46ho/view?usp=drive_link' },
    ],


    'Introduction to Conception': [
        { title: 'Langmans Medical Embryology', url: 'https://drive.google.com/file/d/1SYMJW3LsgiL8yPCSYVqsNLW4K2mATc0y/view?usp=drive_link' },
        { title: 'Visharm Singh Clinical Embryology', url: 'https://drive.google.com/file/d/1k4HsowT7kcqhZ5qspQ6EFbfexNbaXRqg/view?usp=drive_link' },
    ],

    'GIT Part 2': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1mZ_xgeoAeL4i_kAceM3KgoTkPwsjJ1LH/view?usp=drive_link' },
    ],

    'GIT Histology': [
        { title: 'GIT Histology', url: 'https://drive.google.com/file/d/1E-c62AqK6Qfo0QeQFxS1IluCZa3MQgf0/view?usp=drive_link' },
        { title: 'Acesory Organs Histology', url: 'https://drive.google.com/file/d/1LRA54aHxhCsNVe2BkTPhEdFfZcAAd0J3/view?usp=drive_link' },
        { title: 'Liver Histology', url: 'https://drive.google.com/file/d/11ftEnusMryqw1Mco0pg3YcFNGWzmdUr8/view?usp=drive_link' },
        { title: 'Large Intestines Histology', url: 'https://drive.google.com/file/d/1FKzSDn_fw_s5nbKahzwFSx7LTaZ_e9zU/view?usp=drive_link' },
        { title: 'Small Intestines Histology', url: 'https://drive.google.com/file/d/1y2BLhb3gkYF7GB4uhbNbabBY5cXKpcLa/view?usp=drive_link' },
        { title: 'Stomach Histology', url: 'https://drive.google.com/file/d/1nJL6tq1qxskBJekciAFGaQl9Qy2JlqP5/view?usp=drive_link' },
        { title: 'Billiary Passages Histology', url: 'https://drive.google.com/file/d/1hB-sMYnDr44i3Lff69JZX6BV4rfxTOBq/view?usp=drive_link' },
    ],


    'Spleen': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1hC0f9d25BjQEnHXOnWHZkkc0f2PEEldr/view?usp=drivesdk' },
    ],
    'Stomach': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1XxBKrH6aHczSyID1zmRr2XjuABVP2hPf/view?usp=drivesdk' },
        { title: 'Extra Class Notes', url: 'https://drive.google.com/file/d/1Mv9R8rNTVGL0BkiCGbNyoha1bFmCfDP9/view?usp=drivesdk' },
    ],
    'Oral Cavity': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1LRfCM9CyZUUl6mPC7UV-rPTjSf88FWqG/view?usp=drivesdk' },
    ],
    'Anterior Abdominal Wall': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/19oyCukgRXeW4IY_LYVvOL7jIyIo6r4o2/view?usp=drivesdk' },
        { title: 'Extra Class Notes', url: 'https://drive.google.com/file/d/1uxC-lzJhBdFQgD3iN0DA3dJ_HVZyTNxw/view?usp=drivesdk' },
    ], 
    'Inguinal Canal': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/10so2tcw9wuEMnhTUpptNfP_XKM4K9QLF/view?usp=drivesdk' },
    ],
    'Pancreas': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1PzJ6pH82yVK2XAasdxC6VLX9dKU2WE0Y/view?usp=drivesdk' },
        { title: 'Extra Class Notes', url: 'https://drive.google.com/file/d/1c1Al4bzuwAE93RfkFUFy4AmS2VET1FYo/view?usp=drivesdk' },
        { title: 'Extra Class Notes', url: 'https://drive.google.com/file/d/1hjVAiTibMWoHcmaRqB9EgFHA-hx5vfam/view?usp=drivesdk' },
    ],

    'Small Intestines': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/18u9S9_GOMz44Joxhtlysze1NvEy2Q6DH/view?usp=drivesdk' },
        { title: 'Extra Class Notes', url: 'https://drive.google.com/file/d/1mczuGcRZUJ-2OSAp58QzyTJbOqtt7I5m/view?usp=drivesdk' },
    ],

    'Large Intestines': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1t7ubj0t2f6-1GjkuYi6t_Y5JNtO-YpVQ/view?usp=drivesdk' },
        { title: 'Extra Class Notes', url: 'https://drive.google.com/file/d/1Sds_X69xB9acfGqhM-OPhsQR16hI1X6P/view?usp=drivesdk' },
    ],
    'Rectum and Anal Canal': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1rA2EI_7jGDX6R5LDdfGCTTx8IUMZm5r1/view?usp=drivesdk' },
    ], 
    'Liver and Gall Bladder': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1ewV8a-ztAF9DjrMLjopCcHHyjtN16I3a/view?usp=drivesdk' },
        { title: 'Extra Class Notes', url: 'https://drive.google.com/file/d/1qfwWGbk1iuYOaueV18q_IME3p1QCPPOq/view?usp=drivesdk' },
    ],
    'Abdominal Esophagus': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1D9FOL0vkVMzpLGxGpOSN2Fyu5256BAfP/view?usp=drivesdk' },
    ],
    'Peritoneum': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1aQNJfPjspQfBpq5NsCzf-u9ZRAlD8H1z/view?usp=drivesdk' },
    ],

    'Introduction to PH': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1KlMpHlWjvng5J7-jD5YqAGMJCdwJIDWs/view?usp=drivesdk' },
    ],
    'Demography': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1yA8tJLNvKnTzmEgviJuK5rRiP0yYplfD/view?usp=drivesdk' },
    ],
    'Primary Health Care': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1wWZTXbhg7C04e7izrrhqlGucgJDPcTxP/view?usp=drivesdk' },
    ],
    'Health Promotion': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1gfrTaDzNPDy7HXJOLqho6GD8IklIARjI/view?usp=drivesdk' },
    ],
    'History of Public Health - Chapter 1': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1GquqZRiq1bgz7simGyfbVqi00qIJ0R2C/view?usp=drivesdk' },
    ],
    'MCS210 Term 1': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1KPSslGoOPIhZ1N5BE7P22MEwoMYbiGAJ/view?usp=drivesdk' },
    ],
    'Introduction to Food and Nutrition': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1Klq2rxqR8sRUMiJIcZEerBG0M5_XOKNZ/view?usp=drivesdk' },
    ],
    'Introduction to Environmental Health': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1IN-Q5vbK8bWVQ6XK4JVtyDyVXs2Fuk-m/view?usp=drivesdk' },
    ],
    'Water Sources': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1yBhE5CbdbyFK5Xq3HZom4UrkJ7hYPFcJ/view?usp=drivesdk' },
    ],
    'Water Purification': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1OlWI1cB_uZYb-23FP16Xu0wBh352lbtg/view?usp=drivesdk' },
    ],
    'Onsite Sanitation': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1ATnEcN21KPH7fJ4Cm80OWU1WyHz0G195/view?usp=drivesdk' },
    ],
    'Conventional Sewage Treatment': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1tQur3J1F2aUy-BtZe1oGupC0V8zpGiCp/view?usp=drivesdk' },
    ],
    '2nd Year Public Health': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1_hSvEW1NOV3F88py3C29uGdM2d2R51EM/view?usp=drivesdk' },
    ],
    'Human Resources for Health (hbr-zmb-2011)': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1t6cR1sBQzd92Msi4034iHS1AHnJ3Upl4/view?usp=drivesdk' },
    ],
    'HIV/AIDS Programming': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1UVOnApBUoNBHKn_1rRuC5i7NWDu3xt4c/view?usp=drivesdk' },
    ],
    'Malaria': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1oOnB4ZbRJ7OZ-Ti_pelKozCwxN89-VUb/view?usp=drivesdk' },
    ],
    'TB Programming': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1sSDZLbNQIiTSkDyaZmf1ioxFvPibomiL/view?usp=drivesdk' },
    ],
    'Zambia Comprehensive Multi-Year Plan': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1nEPr77u--hH-mt1nXZGDqt5wFeE5l3Lb/view?usp=drivesdk' },
    ],
    'Zambia NMESP 2022 to 2026': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1M92tbSv7S_yFiXHNXg5LBa5xOuzWBYDC/view?usp=drivesdk' },
    ],
    'Zambia Demographic and Health Survey (ZDHS) 2024': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/11KKWcBlPNGLFiVXHx5IzpChTDLCmTp1i/view?usp=drivesdk' },
    ],
            
                'COPD': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1TRXeylsfQOwdsdTE4nGODYg0_IwStxIq/view?usp=drivesdk' },
    ],
    'Pulmonary Embolism': [
        { title: 'Class Notes', url: ' ' },
    ],
    'Pleura Effusions': [
        { title: 'Class Notes Unilus', url: 'https://drive.google.com/file/d/18LsT7O21_IgiWXtLAS4oXpwy79crvg9l/view?usp=drivesdk' },
     { title: 'Class Notes Dr. Nkole', url: 'https://drive.google.com/file/d/1VliUZrTYK4DRw_hE7fI2S8m_U6_eRLsO/view?usp=drivesdk' }
    ],
    'Pleura Effusions & Empyema': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1aMjiRqFhnuPlcoJhQ8_SX28-i8kbB5n6/view?usp=drivesdk' },
    ],
    'Pneumonia': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1bo2TjXwWaguRg5Daw6ukoDwE4Mh7lMZg/view?usp=drivesdk' },
    ],
    'TB': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1ht_3a-ph2FBDO7WG-lG5frhWi9WhdsDs/view?usp=drivesdk' },
    ],
    'ECG Interpretation': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1NKpMK4YUYOmoaFjjjAOIRgiEJlm0xdbj/view?usp=drivesdk' },
    ],
    'Heart Failure': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1nc6tp6Pwb-S7lvu7QwWMnQ6n1OasV6sO/view?usp=drivesdk' },
    ],
    'ABG Interpretaiton': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1MMNKLtM4lkq0Ts2lpreDgm-7TSKq9_9x/view?usp=drivesdk' },
    ],
    'Rheuatic Fever': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1QeACw-QgnhCSH-absv9sLHGf73ryTADh/view?usp=drivesdk' },
    ],
    'Shock': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/13ZuEsVQ1Kt0yJJ1JSk8aca-vCnn7m8gj/view?usp=drivesdk' },
    ],
    'AKI & CKD': [
        { title: 'Class Notes Dr. Justo Banda', url: 'https://drive.google.com/file/d/10l1V6rU0LHVewUGbJSOZTb02hx6Pgf4n/view?usp=drivesdk' },
         { title: 'Class Notes Dr. Kapambwe', url: 'https://drive.google.com/file/d/1bMg4VlNWgNyfyk15M27lMAIQUuegSnJs/view?usp=drivesdk' }
    ],
    'Diagnostic Renal Disease': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1IzlM5Wy5wBBXDJNYjdtK7KQJ13RCXn-U/view?usp=drivesdk' },
    ],
    'Acute Liver Disease': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1VsPpwT7d7XQ_R80V3f-l3PrBQKNgCEpD/view?usp=drivesdk' },
    ],
    'Chronic Liver Disease': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/16zyscBEHdNrfXxW3Yd8qWkM-XWYPNT9J/view?usp=drivesdk' },
    ],
    'Viral Hepatitis B Infection': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1PDT7UOhxGv0POB-1nJ-hOH-sA_i0MQ3W/view?usp=drivesdk' },
    ],
    'Approach To Unconcious Patient': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/18F2884FbMOJsGrh2X6mchVLx8AY9OYR4/view?usp=drivesdk' },
    ],
    'CVA': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1P-QiP7TGRcKQGMum9yDhPBThxhda58kr/view?usp=drivesdk' },
    ],
    'Rheumatoid Arthritis': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1VaZZZDKbtnLmA3Zz5MdF2gm24pdDmbge/view?usp=drivesdk' },
    ],
    'Karposis Sarcoma': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1f9L-8ChMQneYJQXfuqaeWcIvcWNGwfSp/view?usp=drivesdk' },
    ],
    'Organophosphate Poisoning': [
        { title: 'Class Notes', url: 'https://drive.google.com/file/d/1oLX9ioKeVxX6BPAAO4vOki2XUNlVATT1/view?usp=drivesdk' },
    ],


            'Introduction to Pharmacokinetics and Pharmacodynamics': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1j81eN7oRZ9UpYehPnbvWDp1k7xuMVIY7/view?usp=drive_link' }
            ],
            'Introduction to Physiology': [
                { title: 'Principles of Anatomy and Physilogy', url: 'https://drive.google.com/file/d/1w3TGp4Z6rKdVYyoJu55yvI8JfGz6in0R/view?usp=drive_link' }
            ],
            'Cells and its Components': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1HlsiEXcuw8nN6seljDKczk5iRpdQOQLt/view?usp=drivesdk' }
            ],
            'Cells and Tissues': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1qpiq9hZnlP8ZxZ1Llez-1XvkzTI1gTdj/view?usp=drivesdk' }
            ],
            'Membrane Transport': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/15qyh4bdUgEdZnH1u4r8QApznNoJ9lVNJ/view?usp=drivesdk' }
            ],
            'Smooth Muscle': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1MAeYK8tdLk3X83zWXakBDF48HyDcDsFX/view?usp=drivesdk' }
            ],
            'Skeletal Muscle Tissue': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1m8Ygo1D62MeEj6h1sxqBqUt0hQ8niaG5/view?usp=drivesdk' }
            ],
            'Cardiac Muscle': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1HpU1Lp0e_p8myLWkZDV_9p-ZO3wZeQeF/view?usp=drivesdk' }
            ],
            'Nerve Tissue': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1Jd-fKGkh3UbXNFUCmmiAlfS2iS0LbFpR/view?usp=drivesdk' }
            ],
            'Synapse': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1HxWJf3SkBJ_m0VsIMOW0pbcyIg5XTsA1/view?usp=drivesdk' }
            ],
            'Action Potential': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1l4FiN8Azqh6UeLy1o1KDr7vq-q-RfX59/view?usp=drivesdk' }
            ],
            'Muscle Tissue Disorders': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1pvDbGxGOU6sIX0iInOJ0E1kac5TAZOco/view?usp=drivesdk' }
            ],
            'Body Fluids': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/14quakscolkypc7yy5gd4TnbUZ0GPtr6v/view?usp=drivesdk' }
            ],
            'Pathophysiology of Diarrhoea': [
                { title: 'Class notes', url: 'https://drive.google.com/file/d/1QHdkGDjvQCSpKV7ypDE9BwnURVvySoTy/view?usp=drivesdk' }
            ],
            'Blood Physiology': [
                { title: 'THE BLOOD', url: 'https://drive.google.com/file/d/1PpVPV-8EuPjk6wdjPXT-ArQ-nnisIrlD/view?usp=drivesdk' },
                { title: 'RBC INDICES', url: 'https://drive.google.com/file/d/1THgrcOVbUUxAf02UoNoAit7AhS8pNpbV/view?usp=drivesdk' },
                { title: 'Lymphatic System', url: ''},
            ],
            'The Cardiovascular System': [
                { title: 'Cardiovascular System', url: 'https://drive.google.com/file/d/1-J8es9a91P7VOs8jx91zaumR4IcRFSS4/view?usp=drivesdk' },
                { title: 'cardiac muscle AP + ecg', url: 'https://drive.google.com/file/d/10duPH_9yQ4p22CJsOhhCY3tMN24sbckn/view?usp=drivesdk' },
                { title: 'CARDIAC CYCLE', url: 'https://drive.google.com/file/d/1RMfVKQ5RVR73e54ELPVbEENXtttOViR6/view?usp=drivesdk' },
                { title: 'blood flow + BP', url: 'https://drive.google.com/file/d/1lb-LdLoEVj4hesXNtypujsXPs0y6ZelL/view?usp=drivesdk' },
                { title: 'blood pressure regulation', url: 'https://drive.google.com/file/d/1Ef6Kxp7lPS6TMXhmGsG84xAsn8D5vnm5/view?usp=drivesdk' },
                { title: 'CARDIAC OUTPUT', url: 'https://drive.google.com/file/d/1BAh3zXtGKj8PBq-8JTc4m75sOb8OwaBC/view?usp=drivesdk' },
                { title: 'circulation', url: 'https://drive.google.com/file/d/1HqgWdDvGlAS9ugVNRBtzfx3gLLSTM20i/view?usp=drivesdk' }
            ],
            'Respiratory System': [
                { title: 'gas exchange covid', url: 'https://drive.google.com/file/d/18Okz-9yn-wlIzPZ0iHhBCQg0ctd218NV/view?usp=drivesdk' },
                { title: 'Mechanics of Respiration', url: 'https://drive.google.com/file/d/1uVh81qTLQ2kzOyPeEcqW1a32WLPvCTd5/view?usp=drivesdk' },
                { title: 'hypoxia', url: 'https://drive.google.com/file/d/16PdcSH2qSVkhJifx5TSkrBKFJmqB-eQa/view?usp=drivesdk' },
                { title: 'Intro respiratory', url: 'https://drive.google.com/file/d/1PBWbl9STxiS8BB60TknzIyw3cdM9Op5x/view?usp=drivesdk' },
                { title: 'mount sickness', url: 'https://drive.google.com/file/d/1GXqUZve5QND8G0mSyD5IaqJAKtjbjM16/view?usp=drivesdk' },
                { title: 'mecha vent and CPR', url: 'https://drive.google.com/file/d/1t2berZb9KzIm_btD48icib6-mivFHP3Z/view?usp=drivesdk' }
            ],
            'GIT': [
                { title: 'Digestive system', url: 'https://drive.google.com/file/d/1QhGnacKWRwncZ-T3ss5DdvHxbexH3LSp/view?usp=drivesdk' },
                { title: 'liver, bile, pancreas', url: 'https://drive.google.com/file/d/18s6IU7fIzZBeAvbibEgyLZmcTiFX5XGL/view?usp=drivesdk' },
                { title: 'Liver and Bile', url: 'https://drive.google.com/file/d/1Oa6VJBC5svJzm7MhUcvIhgBgekKjNqeN/view?usp=drivesdk'},
                { title: 'Digestion of Carb, PROT, FAT', url: 'https://drive.google.com/file/d/15w5auMlkJBSRAjj3KGgMoi1wJvRDznZT/view?usp=drivesdk' },
                { title: 'GI motility, MASTICATION, DEGLUTITION', url: 'https://drive.google.com/file/d/1oyL8ZHkvb8-yL3BRXTjzZuLCym25NqXL/view?usp=drivesdk' },
                { title: 'Pancreatic secretion', url: 'https://drive.google.com/file/d/1Br53q-ZkBAvh70wxfcytAQsyF_4opG8H/view?usp=drivesdk' },
            ],
            'GIT Pathology': [
                { title: 'Gastrointestinal Tract', url: 'https://drive.google.com/file/d/1xscvSnBn6GSx-blsdufmXaE31PNIrTo8/view?usp=drivesdk' },
                { title: 'The small intestines', url: 'https://drive.google.com/file/d/1OeepHnSgjkZ84kRveSnMhi585N-qSHga/view?usp=drivesdk' },
                { title: 'The large intestines', url: 'https://drive.google.com/file/d/1br444lzMhqiPdsF77ximGHznBI2xzmV-/view?usp=drivesdk' },
                { title: 'Appendix', url: 'https://drive.google.com/file/d/1fM4bGMR8vsR_S62Ld2DH6by8cpc4MYTZ/view?usp=drivesdk' },
                { title: 'GIT Pathoma - ToToZ Collection', url: 'https://drive.google.com/file/d/11rNGOuqBvC6d5BgKHDwo1RbGHLeBAC6H/view?usp=drivesdk' },
            ],
            'Accessory Organos of the GIT': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/15ZMB3b00UasjE2uJTFvZJUNAXojWGirk/view?usp=drivesdk' },
            ],
            'Disorders of the Male Reproductive System': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1AkjMrMD1Am36MJrV1nfa79b40E_aIQ7Z/view?usp=drive_link' },
            ],
            // 'Female Reproductive System Pathology': [
            //     { title: 'FEMALE REPRODUCTIVE SYSTEM', url: 'https://drive.google.com/file/d/116TwuhLlKkOkLfFgNYEOcfJdyv1mHJIk/view?usp=drive_link' },
            //     { title: 'OVARY', url: 'https://drive.google.com/file/d/1p5HHa39z_L_ehyXNHI5cqOvhW_kxAKKS/view?usp=drive_link' },
            //     { title: 'OVARIAN TUMORS', url: 'https://drive.google.com/file/d/16ihYiXxqMlbKjgKBVndo4L7fsA9eb7_K/view?usp=drive_link' },
            //     { title: 'ENDOMETRIUM AND MYOMETRIUM', url: 'https://drive.google.com/file/d/1iJbXvcIP0DRG9IAfUWX6U9j3zMAYIxfG/view?usp=drive_link' },
            //     { title: 'GESTATIONAL PATHOLOGY', url: 'https://drive.google.com/file/d/1AZE3qVG85rahbZzSFz0LqtCIt5a_4LQs/view?usp=drive_link' },
            //     { title: 'BREAST PATHOLOGY', url: 'https://drive.google.com/file/d/1-eDfXPs9R8YKxmumnGqN5yp1bDoR1MWY/view?usp=drive_link' },
            //     { title: 'Benign breast lesions', url: 'https://drive.google.com/file/d/1Gt-27A4-fn0sgUqKL8eXTFxKH2Sm0Dq9/view?usp=drive_link' },
            // ],
            'Liver Pathology': [
                { title: 'Class Notes Part 1', url: 'https://drive.google.com/file/d/1u3Sgl-NI_cNTrzg30yB1BE9SF-CZxbY7/view?usp=drive_link' },
                { title: 'Class Notes Part 2', url: 'https://drive.google.com/file/d/163omy6E9o6UmroW4E1YnDR6ovp7RAgw6/view?usp=drive_link' },
                { title: 'ToToZ Notes', url: 'https://drive.google.com/file/d/18v6BgSkiTbuYgauPKtkbx-6a7PWmCQOd/view?usp=drive_link' },
            ],
            'Skin Pathology': [
                { title: 'Class Notes Part 1', url: 'https://drive.google.com/file/d/1kzNr4Ny0tZDcr2A98R3YXI30uYXYJJ6o/view?usp=drive_link' },
                { title: 'Class Notes Part 2', url: 'https://drive.google.com/file/d/1kzNr4Ny0tZDcr2A98R3YXI30uYXYJJ6o/view?usp=drive_link' },
                { title: 'ToToZ Notes', url: 'https://drive.google.com/file/d/17w_ib7lLaE-mP8iON6jqR8aFIz2B36pi/view?usp=drive_link' },
            ],
            'Renal Pathology': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1jWxEP7MJJiuqpgZbTL6yrLxz-vpEgDP-/view?usp=drive_link' },
            ],
            'CNS Pathology': [
                { title: 'Class Notes Part 1', url: 'https://drive.google.com/file/d/1JqV-tfq-lB22t0jyyTDsAg0OLrVKGvSO/view?usp=drive_link' },
                { title: 'Class Notes Part 2', url: 'https://drive.google.com/file/d/1Jkr_nI118TiQrq0FPOtmdUm96d8SBAvT/view?usp=drive_link' },
                { title: 'ToToZ Notes', url: 'https://drive.google.com/file/d/18JqpyuKg4Z8fCrFLnwK-k8Cl3nPW-3R6/view?usp=drive_link' },
            ],
            'PATHOLOGY OF BONES, JOINTS, MUCLES AND TUMOURS': [
                { title: 'Class Notes Part 1', url: 'https://drive.google.com/file/d/1ChBRToFyev1wUotBnhsnX09vSSRTcyJr/view?usp=drive_link' },
                { title: 'Class Notes Part 2', url: 'https://drive.google.com/file/d/1oh3o6ticbMiTYwQuaG9u2G4vmH3kKT47/view?usp=drive_link' },
            ],
            'Laboratory Diagnosis of Disorders of the Testes': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1IFRnbBDp3BttaLd8m9kIYjzx9v4OnURL/view?usp=drive_link' },
            ],
            'Laboratory Diagnosis of Non-Infectious Disorders Male': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1S6w8Py8leXy24D_nG3Pa13eoxia5a4Ux/view?usp=drive_link' },
            ],
            'Laboratory Investigations for Infectious Diseases of the Male Reproductive System Part 2': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1L-PKUcII0Zg0MpwG1puZZkoZnIm3aVSe/view?usp=drive_link' },
            ],
            'Laboratory Investigations for Infectious Diseases of the Male Reproductive System': [
                { title: 'Class Notes', url: '' },
            ],
            'Laboratory Diagnosis of Disorders of the Pituitary Gland': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1s55BP2NDdvG1e1TZHwuJHqGTjE5CRWE4/view?usp=drive_link' },
            ],
            'Laboratory Diagnosis of Non-Infectious Diseases of Female Reproductive System': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1Elm2CLN8rKJaMtKXR6b-UbtmixM6ZlKi/view?usp=drive_link' },
            ],
            'Principles of Hormonal Assays': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/14Nwgm206iclZQS5ZFIKTsBLSnNoqznAp/view?usp=drive_link' },
            ],
            'Examination of the Synovial Fluid': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1wKAHl4KcuCUeb73nvDzZ3tYNzPrzrUX9/view?usp=drive_link' },
            ],
            'Laboratory Investigations for Non-Infectious Diseases of the Skin': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1hWmVfrjSca_obw1BnRahFRNTQijMmn03/view?usp=drive_link' },
            ],
            'Laboratory Investigations in Non-Infectious Diseases of the Musculoskeletal System': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1tg_VV0RCgW2SJWd7ZM-ZBl9ffEl50Ycg/view?usp=drive_link' },
            ],
            'Parasitic Infections of the CNS': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/10Ge2d2MXtC8nN0cmNn1nReM6CX417ifh/view?usp=drive_link' },
            ],
            'The Cerebral Spinal Fluid Examination': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1_SFpeQXWm9Z5b7l-2HZ_GqmuIII1E-et/view?usp=drive_link' },
            ],
            'Laboratory Investigation of Infectious Diseases of the Skin': [
                { title: 'Class Notes', url: 'https://docs.google.com/presentation/d/1v3qrfJLZzPNv1_bwTpQNkg1Dy4lFFivr/edit?usp=drive_link&ouid=110700472908024825820&rtpof=true&sd=true' },
            ],
            'Laboratory Investigations for Bacterial and Fungal Infections': [
                { title: 'Class Notes', url: 'https://docs.google.com/presentation/d/1J1-9NlSMCMkoIOwYVlwZ4TxYYiaUbfC5/edit?usp=drive_link&ouid=110700472908024825820&rtpof=true&sd=true' },
            ],
            'Laboratory Investigations for Bacterial and Fungal Infections Part 2': [
                { title: 'Class Notes', url: '' },
            ],
            'Laboratory Investigations for Infections of the Musculoskeletal System': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/12QNmO0d_v7soJVHSsgQ49IylxMjmhReQ/view?usp=drive_link' },
            ],
            'Malignant and Hemorrhagic Conditions of the CNS': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1FZJVHFdHJO3JQ3CnUxiSqjEG610vnInl/view?usp=drive_link' },
            ],
            'Non-Infectious and Degenerative CNS Conditions': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/13SjKPmqkNF7TQQeAjCFOc8lQGWXnrp_y/view?usp=drive_link' },
            ],
            'Reticuloendothelial System and Parasitic Infections Laboratory': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1fg9WBojhFBGx6WV6H4xWIWJnVpSVZ_8Z/view?usp=drive_link' },
            ],
            //    'Pelvic Osteology': [
            //     { title: 'Class Notes Part 1', url: 'https://drive.google.com/file/d/1qVeEa3yJUI--Kku8JJ7Sw-KPlznMV5Mk/view?usp=drivesdk' },
            //      { title: 'Class Notes Part 2', url: 'https://drive.google.com/file/d/1AJmsqXWNbYYoGpGwO75MgBCcBYakk_Hd/view?usp=drivesdk' }
            // ],
            // 'Pelvic Musculature': [
            //     { title: 'Class Notes 1', url: 'https://drive.google.com/file/d/11cjU0rJGOVH2j4zlxqfruN9kHhcBJO_D/view?usp=drivesdk' },
            //      { title: 'Class Notes 2', url: 'https://drive.google.com/file/d/1dqAh8vYacOBh1HezUz2KSmxm-4AuHEcD/view?usp=drivesdk' },
            //       { title: 'Class Notes 3', url: 'https://drive.google.com/file/d/1F4DfNZgw5FX61Tqw9DGu9B7J3aTjgNCq/view?usp=drivesdk' },
            //       { title: 'Gluteal Muscles', url: 'https://drive.google.com/file/d/1dSWVeu5K0klbT8ZyjmmBjGHlYTdN1ZUJ/view?usp=drivesdk' }
            // ],
            // 'Pelvic Neurovasculature': [
            //     { title: 'Class Notes 1', url: 'https://drive.google.com/file/d/16nBbxpUgXSDqACEkJvYYc-OU09gGbU_U/view?usp=drivesdk' },
            //      { title: 'Class Notes 2', url: 'https://drive.google.com/file/d/1RzdgsbVv7WEV9ZOQay49IlpeYzrznQyp/view?usp=drivesdk' },
            //       { title: 'Class Notes 3', url: 'https://drive.google.com/file/d/1naacsCMgneX4YvC5Txb8yNjRzd8w5xWS/view?usp=drivesdk' }
            // ],
            // 'Male Gross': [
            //     { title: 'Class Notes', url: 'https://drive.google.com/file/d/1zrz24a6Kq96VzBJYTIpL4ZxPI3xeGG-J/view?usp=drivesdk' }
            // ],
            // 'Male Histology': [
            //     { title: 'Class Notes 1', url: 'https://drive.google.com/file/d/1SGEVprdXx_fMHMMI6sH-FvS2xI3eyBi2/view?usp=drivesdk' },
            //      { title: 'Class Notes 2', url: 'https://drive.google.com/file/d/1VWFOO9NgwWXnD6YLyObFphXDDQ_sTrzb/view?usp=drivesdk' }
            // ],
            // 'Female Gross': [
            //     { title: 'Class Notes', url: 'https://drive.google.com/file/d/10VELxiGVVHHgWb8ZXrD4E0Sij9xWZrDk/view?usp=drivesdk' }
            // ],
            // 'Female Histology': [
            //     { title: 'Class Notes', url: 'https://drive.google.com/file/d/1M9LhXef30pbjSas4neCHPCv8cX09f4k-/view?usp=drivesdk' }
            // ],
            // 'Lower Limb Osteology': [
            //     { title: 'Joints of the lower limb', url: 'https://drive.google.com/file/d/1emrYEwZuwtg4zcp3AG2A1cO4z8XXcIVp/view?usp=drivesdk' },
            //      { title: 'Radiological View', url: 'https://drive.google.com/file/d/19FDpzkgSRxESnQJhfvC9KEycncf_1U-E/view?usp=drivesdk' }
            // ],
            // 'Thigh': [
            //     { title: 'Anterior and Medial Thigh', url: 'https://drive.google.com/file/d/1rRWauYgS4bOnKiIjc3tNV1ArYeP8CdHa/view?usp=drivesdk' },
            //      { title: 'Post Thigh', url: 'https://drive.google.com/file/d/1MPcoXqaNv1ncbTaxdIzXMBUui7k61Jg-/view?usp=drivesdk' }
            // ],
            // 'Leg': [
            //     { title: 'Anterior and lateral Leg',  url: 'https://drive.google.com/file/d/1pZ4_sK04R2_GK7ZWC3fiyekUWntcMgM5/view?usp=drivesdk' },
            //      { title: 'Posterior Leg', url: 'https://drive.google.com/file/d/13Eda9BQl0YQG6SZNvVGJrMXWZlznfqdC/view?usp=drivesdk' }
            // ],
            // 'Lower Limb Neurovasculature': [
            //     { title: 'Arteries and Veins of the lower limb', url: 'https://drive.google.com/file/d/1nOHQGvqlv9tzliNCnTIOO7yoZKVdi7rQ/view?usp=drivesdk' },
            //      { title: 'Sciatic Nerve', url: 'https://drive.google.com/file/d/1jg9BNlmcobSQ5zbuI6csy8u4DQX4woMq/view?usp=drivesdk' },
            //      { title: 'Nerves of the Lower Limb', url: 'https://drive.google.com/file/d/1xiJ0terIWAcyGJelwWVxxKMs_QpElDsY/view?usp=drive_link' }
            // ],
            // 'Upper limb Osteology': [
            //     { title: 'Upper LImb Bones', url: 'https://drive.google.com/file/d/1DMWVBcQRsz5IjWIcrOCQSLMLUmT0RP9m/view?usp=drive_link' },
            //     { title: 'Upper Limb Radiology', url: 'https://drive.google.com/file/d/1VU1zeW6rgzoKabuqJ84zS9fn0bspuVbi/view?usp=drive_link' },
            //     { title: 'Surface Anatomy', url: 'https://drive.google.com/file/d/1ZcrMtAZSSvZeitUkzqFlGU0HpLUN3wES/view?usp=drive_link' },
            // ],
            // 'Arm and Shoulder': [
            //     { title: 'Class Notes 1', url: 'https://drive.google.com/file/d/1papPfHlSIYsw_024a1834dXsPOaqUM8l/view?usp=drivesdk' },
            //      { title: 'Axila', url: 'https://drive.google.com/file/d/1yhh6oW_DfxmeAXvHof-Kke16ix836JoM/view?usp=drivesdk' },
            //      { title: 'Shoulder', url: 'https://drive.google.com/file/d/1jjwuByop_dq6xvtTs5upYrbRlWiR1RmP/view?usp=drive_link' },
            // ],
            // 'Forearm': [
            //     { title: 'Class Notes', url: 'https://drive.google.com/file/d/1fMuE-ZAshLeflnvPIQV_Gs28VLSMa-lE/view?usp=drivesdk' }
            // ],
            // 'Hand': [
            //     { title: 'Class Notes', url: 'https://drive.google.com/file/d/1RBkaWvm-7WTOP1P_8t4XJ2yscXCHElR2/view?usp=drivesdk' }
            // ],
            // 'Upper limb Neurovasculature': [
            //     { title: 'Axillary And Median Nerves', url: 'https://drive.google.com/file/d/1MzvOQBshmiqI6W9cxV-thcXmxF8rN9qL/view?usp=drivesdk' },
            //      { title: 'Radio and Ulna Nerve', url: 'https://drive.google.com/file/d/1WNsuPxJnmuoSPI7Oz--D6oliT2OIQJU0/view?usp=drivesdk' },
            //       { title: 'Brachial Plexus', url: 'https://drive.google.com/file/d/1qmODWtubbNk6-SijdUDvbPIRrqkdar9Q/view?usp=drivesdk' }
            // ],
            // 'Head Osteology': [
            //     { title: 'Class Notes', url: 'https://drive.google.com/file/d/1vrzTMTngSYh5YrsuJkSm-IVqACduHESw/view?usp=drive_link' },
            //     { title: 'ToToZ Notes Part 1',
            //         url: 'https://drive.google.com/file/d/1YZPSuDXzlYTCCcrEWgk1gdTT_EwgHPFy/view?usp=drive_link' },
            //     { title: 'ToToZ Notes Part 2',
            //         url: 'https://drive.google.com/file/d/1oLKtaBj7ewQpaNjrqvAPBwBJyuUXzxHm/view?usp=drive_link' }
            // ],
            // 'Head Musculature': [
            //     { title: 'ToToZ Notes',
            //         url: 'https://drive.google.com/file/d/18AzrcR9qnCfy04a08GSYM_gNxjC5rszq/view?usp=drive_link' }
            // ],
            // 'Head Neurovasculature': [
            //     { title: 'ToToZ Notes', url: 'https://drive.google.com/file/d/17WHLMvyKcIzN6c0t1EneFc6lUiQ6I1Ha/view?usp=drive_link' }
            // ],
            // 'Brain': [
            //     { title: 'Class Notes', url: 'https://drive.google.com/file/d/1n1kxlbLLvCLgabFKg9mTh4YnF_E-nxk4/view?usp=drive_link' },
            //     { title: 'Cerebral Cortex-ToToZ Collection', url: 'https://drive.google.com/file/d/1427KbGcaPJ1cHbK7nH3FizQFG9ZJVbAJ/view?usp=drive_link' },
            //     { title: 'Diencephalon-ToToZ Collection', url: 'https://drive.google.com/file/d/18FWLvxwEWr2MsamL9Nm9bf5JiUWYjh4N/view?usp=drive_link' },
            // ],
            // 'Central Nervous System': [
            //     { title: 'Class Notes', url: 'https://drive.google.com/file/d/1qKiK3D_McRBlyV1kaEIKxj4z45PeSApj/view?usp=drive_link' },
            //     { title: 'Embryology of the Nervous System', url: 'https://drive.google.com/file/d/1rHREdW7NTxCvVIuuZAmAEv73GSzV7SCJ/view?usp=drive_link' },
            //     { title: 'Cerebral Spinal Fluid Flow', url: 'https://drive.google.com/file/d/1mBrepOBoTz5RkYFouY-eYSUcTiNJkulS/view?usp=drive_link' },
            // ],
            // 'Peripheral Nervous System': [
            //     { title: 'Class Notes', url: 'https://drive.google.com/file/d/1wqq77Ql7B3RsX4_JhoXhINJON2ZrxEBT/view?usp=drive_link' },
            //     { title: 'Cranial Nerves - ToToZ Collection', url: 'https://drive.google.com/file/d/17G2zQ1GG7w8Q8ENnU7WXWXWh4GLr5Wjn/view?usp=drive_link' },
            // ],
            // 'The Ear': [
            //     { title: 'Class Notes', url: '' }
            // ],
            // 'Ventricles & CSF Flow': [
            //     { title: 'Class Notes', url: '' }
            // ],
            // 'Neck Osteology': [
            //     { title: 'Class Notes', url: '' }
            // ],
            // 'Neck Musculature': [
            //     { title: 'Anterior Triangle 1', url: 'https://drive.google.com/file/d/1yqm5SH_2tGaoxK-es3O9MRdODDIKOkwE/view?usp=drivesdk' },
            //     { title: 'Anterior Triangle 2', url: 'https://drive.google.com/file/d/1DqdiWHpFjcQoAPt6usNaMWmmNyYEtbrQ/view?usp=drivesdk' },
            //      { title: 'Posterior Triangle', url: 'https://drive.google.com/file/d/1cSzE2vV3na_F65XrgQCnCnZr_YGxbl62/view?usp=drivesdk' }, 
                
            // ],
            // 'Neck Blood Supply': [
            //     { title: 'Class Notes', url: '' }
            // ],
            // 'Neck Nerve Supply': [
            //     { title: 'Class Notes', url: '' }
            // ],
            // 'Blood Supply': [
            //     { title: 'Class Notes', url: '' }
            // ],
            // 'Nerve Supply': [
            //     { title: 'Class Notes', url: '' }
            // ],
            'Drugs affecting fertility and reproduction': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1bBv75VlNogLTszs-qP0E2PIs_ZAxE3v_/view?usp=drive_link' }
            ],
            'Drugs used in Infertility and Management of cancer related to the reproductive system': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1LbW4j24lyl64YMIn9tecRX4xilKHG-MU/view?usp=drive_link' }
            ],
            'Tocolytics and oxytocic drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/107mAod2ZULfTPw6vSPbcORBnh0arpXYR/view?usp=drive_link' }
            ],
            'Adrenal steroids and related drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1l3ndeFvgJxD0x5xyGPSv3XCPZ_Y4h0-u/view?usp=drive_link' }
            ],
            'Anti - diabetic drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1mlG2vIKS0t4T8NJjGC03eKEexLKIJsKF/view?usp=drive_link' }
            ],
            'Thyroid drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1l_bcE-zApe68ht6XDGBK0g-Lb1NcVrNU/view?usp=drive_link' }
            ],
            'Rheumatoid arthritic drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1vdrmj3yI33BWPRN6ULxkuk13T9wcE6zx/view?usp=drive_link' }
            ],
            'Anti-Gout drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1WcpFCqvMLl3lYDhgNDGl6Gi2k7GW8or_/view?usp=drive_link' }
            ],
            'Principles of chemotherapy': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1s1ZUSkhNPWt_iZVmYvQyBAD7y5w17p3e/view?usp=drive_link' }
            ],
            'Anti-bacterial drugs (cell wall & protein synthesis inhibitors)': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/10CLb_04nYUNhq8xQEdOV4Taj8DuDXTuq/view?usp=drive_link' }
            ],
            'Anti-bacterial drugs (anti-folate)': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1yLw0iECGcu_viyIiQSE-Vdka77R6Lxja/view?usp=drive_link' }
            ],
            'Anti-bacterial drugs (Quinolone)': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1WGLJsaHE3cQ32-9IsDP4KJzy1eJMv5NM/view?usp=drive_link' }
            ],
            'Anti-mycobacterial drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1DiLFrydv2zyAjQNRWMPlo258PkfF_BY0/view?usp=drive_link' }
            ],
            'Anti-fungal drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1WEtMF2S8UDUqtTM3mEk4eQDV_bpGCA06/view?usp=drive_link' }
            ],
            'Antiretroviral': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1UoUSIG7IVrfj-d5tIkOYz4aEI0UNDgBJ/view?usp=drive_link' }
            ],
            'antiviral': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1U_7Kcpv-6uFVkiwbHgWeobg7L33XjWXU/view?usp=drive_link' }
            ],
            'drugs used in parkinsons': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1BTqYD2CEhf2Doz8FMrdL0zq2_3CD2KSs/view?usp=drive_link' }
            ],
            'Antidepressants': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1DS1oUtMLp3qvXYLJHU7wFMcS-TTVnwNK/view?usp=drive_link' }
            ],
            'drugs used in epilepsy': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1KR-LRY_sbf5YKIVXaZAeVMVK55nZEubF/view?usp=drive_link' }
            ],
            'anesthetic drugs': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1ExNN544Hd7P7BkXxGbNp1mWMrmdFuwlL/view?usp=drive_link' }
            ],
            'antipsychotics': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1q-O2M9JS0Q5oJrv0XSe4T2Ol3VKED1vP/view?usp=drive_link' }
            ],
            'Bacterial Classification': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1TcoLu2ddbkziBvLcdk1hatE39djRzSol/view?usp=drive_link' },
            ],
            'Bacterial Cell Wall': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1F5Qif19tOq6GJBViMLTNJ8bdg3kznED4/view?usp=drive_link' },
            ],
            'Bacterial Survivial Mechanisms': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1nufN84couSpBuhZmtz1hngocqBpPakrB/view?usp=drive_link' },
            ],
            'Antibiotic Sensitivity Tests': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/16l6PVjBVjsIXRgwkuvJ8hJPD2KZuLdVN/view?usp=drive_link' },
            ],
            'Notes by Prof Mwanakasale': [
                { title: 'Assignment for Entomology Rotation (2025-2026)',
                    url: 'https://drive.google.com/file/d/1SROvOWnA3s_rb464gukAiZ0Q44AtINdg/view?usp=drive_link' },
                { title: 'Babesia spp Life Cycle',
                    url: 'https://drive.google.com/file/d/1DNHuK1OSHYzyYLiLyATg5DkrzFII08BV/view?usp=drive_link' },
                { title: 'Compare the Different Species of LF Parasites',
                    url: 'https://drive.google.com/file/d/1p1974k6_RKme0E1OVMBZ9q3AnHO9nNCP/view?usp=drive_link' },
                { title: 'Folic Acid Metabolic Pathway',
                    url: 'https://drive.google.com/file/d/1sXM7t7YoijnG8_itifcTzOjUGi4c5uVd/view?usp=drive_link' },
                { title: 'Lecture Schedule for MBS 400 Applied Basic Sciences',
                    url: 'https://drive.google.com/file/d/1Q8F1gi5v2_q7hp2YKs7efxT3Z5ScmYDS/view?usp=drive_link' },
                { title: 'Life Cycle Chagas Disease',
                    url: 'https://drive.google.com/file/d/1vi5dBidNDzGOEjcL3gB4P4RHrIy1FoW9/view?usp=drive_link' },
                { title: 'Life Cycle HAT',
                    url: 'https://drive.google.com/file/d/1VFJWFsv6B55dwwyjsMvqvzOJ_nyshNDK/view?usp=drive_link' },
                { title: 'Life Cycle Malaria 2',
                    url: 'https://drive.google.com/file/d/1wx3lQ1YEafSU2TaaVW67xdpEUAm8SRV8/view?usp=drive_link' },
                { title: 'Life Cycle of Filarial Worm',
                    url: 'https://drive.google.com/file/d/1UD9b99DVFq6wtoNG-3RczxdF5HG0kav9/view?usp=drive_link' },
                { title: 'Life Cycle of Malaria',
                    url: 'https://drive.google.com/file/d/1HnSO6gbnQ5msSKAivomUD8XbS0krPOyO/view?usp=drive_link' },
                { title: 'Posology for Fexinidazole',
                    url: 'https://drive.google.com/file/d/1ZjPJ9bOr0lrcfQ5ijVT8uJnS4Jdp_uh4/view?usp=drive_link' },
                { title: 'Taxonomy for Human Parasites',
                    url: 'https://drive.google.com/file/d/1x6CDJ926Xy9NhJf-sC1_c6kwiuVKKYKb/view?usp=drive_link' },
                { title: 'Variations in the Life Cycle of the 4 Species of Plasmodium',
                    url: 'https://drive.google.com/file/d/1AnWBQe9c0JbwlWgnUVaXeWKfWvIKYDWq/view?usp=drive_link' },
            ],
            'Ultimate Compiled notes': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1KrSrPFXEWEGinR2RjZDfNXjfCxlm36y9/view?usp=drive_link' },
            ],
            'Mr. Njunju': [
                { title: 'Applied Basic Sciences (Clinical Biochemistry)',
                    url: 'https://drive.google.com/file/d/1k4y6Fb9qZDq-F5gtV9dXMrVQTX2PdeiW/view?usp=drive_link' },
                { title: 'Clinical Enzymology',
                    url: 'https://drive.google.com/file/d/1pAJ-6IDdKKNhfctizY--k0gIzv-8TlBj/view?usp=drive_link' },
                { title: 'Water and Electrolyte Balance and Imbalance',
                    url: 'https://drive.google.com/file/d/16z7dFmJbZr4HZ5fiZg8X4Hzkc5ET_e-h/view?usp=drive_link' },
                { title: 'Liver',
                    url: 'https://drive.google.com/file/d/1iBzifdu3GaoHcUkzWXU6DG0vjzDdDci2/view?usp=drive_link' },
                { title: 'Renal Function Tests',
                    url: 'https://drive.google.com/file/d/1HW5U0n4iCgyyJjHkhFfIYgrt0TY47ap_/view?usp=drive_link' },
                { title: 'Renal',
                    url: 'https://drive.google.com/file/d/1Ba2z7YZHZiurwwpcfKu2-nJnZasQoo9F/view?usp=drive_link' },
                { title: 'Thyroid Function Tests',
                    url: 'https://drive.google.com/file/d/1h2XwVNbxTklSmFvl4BZLIRa8dLy_GNYq/view?usp=drive_link' },
                { title: 'Thyroid',
                    url: 'https://drive.google.com/file/d/1861MBDhBLyOLMqiH8t6-yJUy5JSg8Qx_/view?usp=drive_link' },
            ],
            'Dr. Kwangu': [
                { title: 'Recomended Book (Focus on areas such as Obesity, Acid/Base Balance and Metabolism)',
                    url: 'https://drive.google.com/file/d/1sTktQqyjnai7GzGNm0EvQWVbczNwGOeT/view?usp=drive_link' },
            ],
            'Dr. Balakrishnan': [
                { title: 'Biochemistry of Cancer',
                    url: 'https://drive.google.com/file/d/1UnlDDy2Oqhysa06rCgz5a7rf_B0ETsjD/view?usp=drive_link' },
                { title: 'Cancer Genetics',
                    url: 'https://drive.google.com/file/d/1mgU0QDrQQ9MJd8xV2OhaZIHLR57V0-60/view?usp=drive_link' },
                { title: 'Chromosomes and Cell Cycle (IV Year)',
                    url: 'https://drive.google.com/file/d/1fkPL7x26haGa-xahYu0fo27HE8gHktSC/view?usp=drive_link' },
                { title: 'Course Content MBS400 Clinbiochem 2024',
                    url: 'https://drive.google.com/file/d/1HJ0N9_zB_Gbs5R-M0s3WlxWG-95dEI4V/view?usp=drive_link' },
                { title: 'Gene Therapy (IV Year)',
                    url: 'https://drive.google.com/file/d/1mdS9Xay6Rfv78E5-ziLOjn22oOi9g-1K/view?usp=drive_link' },
                { title: 'Genetic Disorders: Disorders of Chromosome Abnormality',
                    url: 'https://drive.google.com/file/d/1zQDrmx2JAyakEezaM0V76yUleFqv_ZDQ/view?usp=drive_link' },
                { title: 'Genetic Disorders: Hereditary Disorders (IV Year)',
                    url: 'https://drive.google.com/file/d/1Aij_ALQZlECIkdasIsouiFTfgoqb2Wxw/view?usp=drive_link' },
                { title: 'Mutations (IV Year)',
                    url: 'https://drive.google.com/file/d/1Sikb_ekZhASvvfHlq5t-bJaziBv6OWFf/view?usp=drive_link' },
            ],
            'Introduction to the Course': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1xDllbzV7m5IrbFSDg6-4iEpRIbfRnTYZ/view?usp=drive_link' },
            ],
            'Introduction & History of Diagnostic Imaging': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1wkAVnrMR0KUz4g3NSIzG4vnigeGuxNR3/view?usp=drive_link' },
            ],
            'Pattern Recognition in Chest Imaging': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1kxdi0JR9_8NSKtIpBzy1bkTy14mhXrJa/view?usp=drive_link' },
            ],
            'Extremity Imaging Pattern Recognition': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/13kYX4NegfvLcwZu70uxteDIkcYUSQmjt/view?usp=drive_link' },
            ],
            'Contrast Studies in Medical Imaging': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1f5TGw4sqxy3fbmqhUCgy9e-p-nYBpeWq/view?usp=drive_link' },
            ],
            'Pattern Recognition of the Abdomen': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1my9dk9l5DUnN-CDL2HWBwZsJtZcBD10D/view?usp=drive_link' },
            ],
            'Pattern Reognition in the Head': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1zBsFlWFBZkVLyQdKsTjiAMRgM6UATLIg/view?usp=drive_link' },
            ],
            'Emergency Radiology Presentation': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1Pz245HD38h-OyqoRRNXp6vgMzRsNgLsv/view?usp=drive_link' },
            ],
            'Dr. Banda': [
                { title: 'Logic Models Transcript (Dr. Chikafuna Banda)',
                    url: 'https://drive.google.com/file/d/10fQlnoPTg14x1VmZnUnl155dFBCAbW00/view?usp=drive_link' },
                { title: 'MBP 320 Monitoring and Evaluation Indicators 2023',
                    url: 'https://drive.google.com/file/d/1Ziy7-TegOGTFyWDdl0WmBuULbLSdJLEq/view?usp=drive_link' },
                { title: 'MBP 320 Problem Tree vs Objective Tree',
                    url: 'https://drive.google.com/file/d/1WyHpPP0yHVyAf0kdIgULgBO-0lCcxnoM/view?usp=drive_link' },
            ],
            'Prof. Siyapila': [
                { title: '01. Epidemiology of Infectious Diseases',
                    url: 'https://drive.google.com/file/d/1PItKLBeDIjPSU9hcveINbtoNkELBVy40/view?usp=drive_link' },
                { title: '2026 Ebola in Central Africa',
                    url: 'https://drive.google.com/file/d/1alFoMS7igfEu56NSO3XaYl1F1234w-wd/view?usp=drive_link' },
            ],
            'Biomedical Ethics': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1_A43_2hKCCpINAMqdYExSapaEIgfEgbv/view?usp=drive_link' },
            ],
            'Prof Code of Ethics': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1icErFug7gqb-ejZl-7MUqjL_H4n__2p3/view?usp=drive_link' },
            ],
            'Communication in Clinincal Practice': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1izfFDjtepD5UmXHqJgvJ8oDVGVxW0WwK/view?usp=drive_link' },
            ],
            'Communication Models in Clinical Practice': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1gqB9c7ZL9rixaAwT7F9QrxlwqEOXDcma/view?usp=drive_link' },
            ],
            'Breast Cancer': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1KFcceEzCw73YXhdyQ1GbBPVPzwH95Vhj/view?usp=drive_link' },
            ],
            'PUD, GRED & Gastritis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1l74YuLylEr5HxAQ0tTZ7zZVnqsfyB_w0/view?usp=drive_link' },
            ],
            'Acute Pancreatitis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1WiWjv6tDzVJYef3_V4sRipct1azukRSy/view?usp=drive_link' },
            ],
            'GIT Bleeding': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1gaKW64HNAW0VS8lBIsiZs4ep_T5_tPKH/view?usp=drive_link' },
            ],
            'Abdominal Trauma': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1oudIiw_vVwYHOSzL2GKPwj5xtALqIMiP/view?usp=drive_link' },
            ],
            'Gall Bladder and Billiary duct Diseases': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1utDjoIGnfypWonByQcqXSxslpHxb0Pg8/view?usp=drive_link' },
            ],
            'Venous Diseases': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/11pNATMSqC3B954jEC1ej2Bq_q7qUxpGQ/view?usp=drive_link' },
            ],
            'Peripheral Vascular Diseases': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1SBFvFG-xISSMJ70Kfnz9d2S_Ap0qGwMB/view?usp=drive_link' },
            ],
            'Surviving Sepsis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1YrLeAfCWHlXKjDm6OX2G-tCLBkZNYIql/view?usp=drive_link' },
            ],
            'Neurological Examination': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/12rqlM7QZ6NS5SC0Xrw6MxftBOc0sg39I/view?usp=drive_link' },
            ],
            'Thyroid Tumors': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/174dOxmSK48KujbMD_4-RuB-W7N7HQjhf/view?usp=drive_link' },
            ],
            'Testicular Swelling': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1LuXX_qa5N702j9V46Vb3lcB6o0e9l0Sh/view?usp=drive_link' },
            ],
            'Septic Arthritis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1AkttYBWPZS-SmvJgrQPghqZDlDq_r-eV/view?usp=drive_link' },
            ],
            'Prostate Cancer': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1Amo0YgN80AUnfsLPMhOZ4F4mY9tK2k8I/view?usp=drive_link' },
            ],
            'Acute Appendicitis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1H9CcSYaWGOF_zy0x9HYA44AwDZkI6o2O/view?usp=drive_link' },
            ],
            'Benign Breast Changes': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1uNkpRgQolEcU2o-Ec2oZA9OqNW63jw0S/view?usp=drive_link' },
            ],
            'Benign Prostate Hyperplasia (BPH)': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1QkT8VsrPOE3p-XpQ0IkLl8AIQU27LRmD/view?usp=drive_link' },
            ],
            'UTI & Urethritis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1oSJdw8geRMIcDQRAWjabJdYOUu33KbKX/view?usp=drive_link' },
            ],
            'Intestinal Obstruction': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1r4Ar9P8FkMpteqy8LB8_KZN3UJK0iuUE/view?usp=drive_link' },
            ],
            // 'Burns': [
            //     { title: 'Class Notes',
            //         url: 'https://drive.google.com/file/d/1E10oxKMRE1TAtsicKl3Gzz6idWuQFY4R/view?usp=drive_link' },
            // ],
            'Diabetic Foot': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1WdkhnhW9dkXmi8XhFSvis8y9Pn_9Vois/view?usp=drive_link' },
            ],
            'Fluid & Electrolytes': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/10vFWUwrJzdC8xZOnVuyn1tNT-cDvborB/view?usp=drive_link' },
            ],
            'Gastric Cancer': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1d-PjIXJsIKh_ig_IHSHf1TYMM78hbgyr/view?usp=drive_link' },
            ],
            'Fractures': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1TNaIDQje-fjkwr4RKMyw033lX-IbT_ZN/view?usp=drive_link' },
            ],
            'Esophageal Cancer': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1oH8dACvDbsMKCG2RzUM_KljXyEG7-4Kh/view?usp=drive_link' },
            ],
            'Anal Pain': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1B4ptHU5dAoKZhnbVxRkoSCXWASlnM-x8/view?usp=drive_link' },
            ],
            'Pancreatitis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1UtJBdL3okDu4vt1l9Rfrgc44RAQx-awk/view?usp=drive_link' },
            ],
            'Surgical Soft Tissue Infection (SSTI)': [
                { title: 'Part 1',
                    url: 'https://drive.google.com/file/d/1tUFZ1deCrhG4rLcZkYY1c4nkxEy86U19/view?usp=drive_link' },
                { title: 'Part 2',
                    url: 'https://drive.google.com/file/d/17DaXLoGzAGD9tnTia61M7pfuOuSJXavt/view?usp=drive_link' },
            ],
            'Joint Dislocations (Knee/Shoulder/Hip)': [
                { title: 'Part 1',
                    url: 'https://drive.google.com/file/d/18V95Know9f7CwdInUQyRzzgCJoLCOxav/view?usp=drive_link' },
                { title: 'Part 2',
                    url: 'https://drive.google.com/file/d/1dKP3BYA5FmEY8u9bFRRVfUBo90ylQoRt/view?usp=drive_link' },
                { title: 'Part 3',
                    url: 'https://drive.google.com/file/d/1UP9_n2uBv-TJ77g-mqw1kR6MbF0xWejZ/view?usp=drive_link' },
            ],
            'Approach to Thoracic Chest Trauma': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1TyHjyKBMnOHu7edL-M-0mj60wsZmA2AM/view?usp=drive_link' },
            ],
            'Osteomyelytis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1T74dS746Mc08IrkVuYY4BAFujwHf_B2_/view?usp=drive_link' },
            ],
            'Groin Hernia': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/19mpex61HqDEdHbpUX-Is2PT3z7yXMMOR/view?usp=drive_link' },
            ],
            'Ventral Hernia': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/18fLCHdngPyUwHxOQqwLEDnd9uzVE07Df/view?usp=drive_link' },
            ],
            'Diagnosis of Labour and Normal Labour': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1iuhlqpdJuXOw1U_G7_l9lsqARYEatbZb/view?usp=drive_link' },
                { title: 'ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1iuhlqpdJuXOw1U_G7_l9lsqARYEatbZb/view?usp=drive_link' },
            ],
            'Abnormal Labour: Poor Progress': [
                { title: 'Class Notes 2023',
                    url: 'https://drive.google.com/file/d/1VcXfCVpciRETgjAonSb5PP19ZKFpK6J1/view?usp=drive_link' },
                { title: 'Class Notes 2024',
                    url: 'https://drive.google.com/file/d/15qH0TTbeQ7hucgKSDt6-uhjgf7ZvSvfT/view?usp=drive_link' },
            ],
            'Induction and Augmentation of Labour': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1Kqf3l2V0swLya-BwnuiCqn_n1HNEjg8-/view?usp=drive_link' },
            ],
            'Malpositions and Malpresentations': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1JBz3T_U4L7C9YptF0cADClyzGMKIwLVB/view?usp=drive_link' },
            ],
            'Breech Delivery': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1Sxc-trXpqLyMcUbJAnVfBG3gAqWz8vUY/view?usp=drive_link' },
            ],
            'Assisted Vaginal Birth': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1NhjCJFgbSXKvDmVzwfSa3HzpdB7llQq3/view?usp=drive_link' },
            ],
            'Caesarean Section/VBAC': [
                { title: 'Class Notes 2023',
                    url: 'https://drive.google.com/file/d/10zcdGTqy3kqGqYEpglu-L5XhxEVzMzz2/view?usp=drive_link' },
                { title: 'Class Notes 2025',
                    url: 'https://drive.google.com/file/d/17SRKUVhzqUvsMDTrtHn6tOhxbk7osLDJ/view?usp=drive_link' },
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/1PKo0TsAbLMIeHcq_HIMqX4llPZo2YrR4/view?usp=drive_link' },
            ],
            'Physiological Changes in Pregnancy': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1UsO0XBEFyH6uUUBqpclOcaP-QamWM1UX/view?usp=drive_link' },
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/15f_vZpiWwTVJthRixD2p7g7UUvVmgGjX/view?usp=drive_link' },
            ],
            'Disorders of the Menstrual Cycle': [
                { title: 'Old Notes',
                    url: 'https://drive.google.com/file/d/1QpTbFY60R5QuUJjIQ68Fzgkswk7nc2l8/view?usp=drive_link' },
                { title: 'Class Notes 2026',
                    url: 'https://drive.google.com/file/d/1Jx7hydJFI4QrhyLPp98LWLapSmLYq-vY/view?usp=drivesdk' },
            ],
            'PROM': [
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/1-a4c13Ev9IeL2PuDbe8t9GJLWfuhCPmp/view?usp=drive_link' },
            ],
            'Abnormal Uterine Bleeding': [
                { title: '1st Class Notes',
                    url: 'https://drive.google.com/file/d/1oAe47QUKPpIr7eIZzsqOarxvPNV-hmZf/view?usp=drive_link' },
                { title: '2nd Class Notes',
                    url: 'https://drive.google.com/file/d/1jygXVYUxsATdtrb1EU5g6eTrl8xz5sLd/view?usp=drivesdk' },
            ],
            'Abortions (Miscarriages)': [
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/14SsGtF7EWWghRUhJVql2G6BJD-XdKtYY/view?usp=drive_link' },
            ],
            'Obstetric Haemorrhage': [
                { title: 'Class Notes 2023', url: 'https://drive.google.com/file/d/1Jkz_7WCdp_2_oFDx-MMENmkg_vOU2BDY/view?usp=drive_link' },
                { title: 'Class Notes 2026',
                    url: 'https://drive.google.com/file/d/1wF5esbyxdx5aoW0WHPz9ginNGSjhGvOy/view?usp=drive_link' },
                { title: 'ToToZ Notes', 
                    url: 'https://drive.google.com/file/d/1ljr-PLxdtN97yL-Gjy4LomYmAwJAnxSo/view?usp=drive_link'
                }
            ],
            'Hypertensive Disorders in Pregnancy': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1AYt2R-iVOKlYTMPmdqlJwD4RtSrEymp3/view?usp=drive_link' },
                    { title: 'Class Notes 2026',
                    url: 'https://drive.google.com/file/d/1UIgkM-7PFhGfaFytsCrK_zAho7YY_Pk_/view?usp=drivesdk' },
            ],
            'Ectopic Pregnancy': [
                { title: 'Class Notes old',
                    url: 'https://drive.google.com/file/d/1kcxu734HcNZIuCqT-C0227X7D1hKySBI/view?usp=drive_link' },
                { title: 'Class Notes 2026',
                    url: 'https://drive.google.com/file/d/1UDL2sh5P-sOYxf_OnHp-nSdVPfqsvhXk/view?usp=drivesdk' },
            ],
            'PMOS and Secondary Amenorrhoea': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1hcB0ZP-_4RgEzdDfnsFZn6qXo796uzXN/view?usp=drive_link' },
                { title: 'Class Notes 2026',
                    url: 'https://drive.google.com/file/d/12lVx5XVNWG3DtoMrnnxFWsKNGQTVgg1C/view?usp=drive_link' },
            ],
            'Puerperium and Lactation': [
                { title: 'Class Notes 2026',
                    url: 'https://drive.google.com/file/d/13O5xDCld77WEihRxXdbchX2MvSgbLX8f/view?usp=drive_link' },
            ],
            'Cervical Cancer and Screening Methods': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1e8S3xLhZZlCu4eXaTL6oJpyNI8qd2OJO/view?usp=drive_link' },
            ],
            'Postpartum Haemorrhage': [
                { title: 'Class Notes 2023',
                    url: 'https://drive.google.com/file/d/1n3IOR-kwvonYGWjJDvXIv5fXRlrmvXcb/view?usp=drive_link' },
                { title: 'Class Notes 2025',
                    url: 'https://drive.google.com/file/d/1JUMoWLnBJ-XyBsaCe8nKE54ExpCwVOoe/view?usp=drive_link' },
            ],
            'Obstetric Injuries': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1LALzZWqY6i9DRoVCFhSRCnzqB1TJG8Mo/view?usp=drive_link' },
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/1wF5esbyxdx5aoW0WHPz9ginNGSjhGvOy/view?usp=drivesdk' },
                { title: 'ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1ljr-PLxdtN97yL-Gjy4LomYmAwJAnxSo/view?usp=drivesdk' },
            ],
            'Lower Genital Tract Infections, Vaginal Discharge and PID': [
                { title: 'Class Notes 2026', url: 'https://drive.google.com/file/d/16e9IBrA8dgiMGqsf0uuHA-0wYHdJDra4/view?usp=drive_link' },
            ],
            'HIV in Pregnancy': [
                { title: 'Class Notes 2026',
                    url: 'https://drive.google.com/file/d/1AuwmZ4yPWJ36PxhRwZ4dKxxk7HGpcz_1/view?usp=drive_link' },
            ],
            'Endometrial Cancer': [
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/1v0o_Io3MQC6FtSXcGB6YDIs1v3itZO_E/view?usp=drivesdk' },
            ],
            'Multiple Pregnancy': [
                { title: 'Class Notes Old Notes',
                    url: 'https://drive.google.com/file/d/1mSzaqUQr9IXSltso3tL62TYZ29ih06Km/view?usp=drive_link' },
                { title: 'Class Notes 2026',
                    url: 'https://drive.google.com/file/d/1FUApGmfpPBak5Pu58XDRHHi2PySEFn2g/view?usp=drive_link' },
            ],
            'Infertility and Subfertility': [
                { title: 'Class Notes Old Notes',
                    url: 'https://drive.google.com/file/d/1rj28MYnySpg41LyexxvReEFsjc1NcvcQ/view?usp=drive_link' },
                { title: 'Class Notes 2026',
                    url: 'https://drive.google.com/file/d/12t5oXt9_Zx2qgYFRSw5R61ozzwLjkc0P/view?usp=drive_link' },
            ],
            'Gestational Trophoblastic Disease': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1ziQMTFlakl-BuuZ3vkUJOTEwVnMfyCzU/view?usp=drive_link' },
            ],
            'Pre-conception Counselling and Prenatal Diagnosis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1mzeqhBs_dKruqq6W7JRw2uobjyMCPnrx/view?usp=drive_link' },
            ],
            'Tumours of the Ovary': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1HhuNtMAv2eGHaTbqjax726EWNYwvi80u/view?usp=drive_link' },
            ],
            'Sexually Transmitted Infections: Syphilis': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1o6J43Iq-h3I1YRvz5FsHaYm__EE4vzwj/view?usp=drive_link' },
            ],
            'Diabetes in Pregnancy': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1LvHSPnt80xtAZUO4hflwSV8pJ0P5-bRD/view?usp=drive_link' },
            ],
            'Pelvic Organ Prolapse': [
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/18YY7c3zVxKEoiZpU-dbGsnWd8Jtf1kZ8/view?usp=drive_link' },
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1ennSA_eXqMgB3MVrZ9TixmZT0HqQRNKh/view?usp=drive_link' },
            ],
            'Urinary Incontinence (Including Urogenital Fistula)': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1ennSA_eXqMgB3MVrZ9TixmZT0HqQRNKh/view?usp=drive_link' },
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/10nRNruWXwv_DmewbsdJGA53pNN9EGvE1/view?usp=drivesdk' },
            ],
            'Differences of Sex Development Parts 1 & 2': [
                { title: 'Class Notes 2026 Part 1',
                    url: 'https://drive.google.com/file/d/1wT2wGI0NlpqZxe-Zvn6LwvwZH0T27LDS/view?usp=drivesdk' },
                { title: 'Class Notes Part 2',
                    url: 'https://drive.google.com/file/d/1kT2g6d2NE1YG2UlnqZkJQGI1ZryqcjZD/view?usp=drive_link' },
                { title: 'Class Notes Part 1 & 2',
                    url: 'https://drive.google.com/file/d/1JZtrZ9reDctOWX3DkBKUdvH1TXnnvqNm/view?usp=drivesdk' },
            ],
             'Contraception': [
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/11eeotqYUFfSuA9XAUBT8n54TtP9lIzLN/view?usp=drivesdk' },
            ],
            'Rh Alloimmunization': [
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/18ucGkp715a-ksEU-gTaCuMOnEOsbajk9/view?usp=drivesdk' },
                { title: 'old Class Notes',
                    url: 'https://drive.google.com/file/d/1XSBYd0IvHgFpqIkzr8PqJVrd6eup9rQm/view?usp=drivesdk' },
            ],
            'Fetal Growth Restriction and Fetal Surveillance': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1WuI_U7PqJR_v6_t-nBXHhe6pw1Z5ybiT/view?usp=drive_link' },
                { title: '2026 Class Notes',
                    url: 'https://drive.google.com/file/d/1fVJ_jxuKXSefe-b9PlcJ8l2Us122xkJe/view?usp=drivesdk' },
            ],
            // Term 1
            'Common Terminologies Used in Pharmacology': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1coAV92I6Srg24uctUbTtoA8IF68yuIrV/view?usp=drive_link' },
            ],
            'Membrane Transport and Absorption': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1T2c6mwIO3YaAJ0t7_2-LQnc-qb51uzrr/view?usp=drive_link' },
            ],
            'Introduction to Pharmacokinetics and Pharmacodynamics': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1j81eN7oRZ9UpYehPnbvWDp1k7xuMVIY7/view?usp=drive_link' },
            ],
            'Bioavailability First-Pass Elimination': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1LJtvHJEmaRPnXSzfxIX4OpLSeKIkSI_6/view?usp=drive_link' },
            ],
            'Drug Distribution': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1R6HR_RMh7UAHja6KsrWXvlzGQx1t9DRv/view?usp=drive_link' },
            ],
            'Drug Excretion': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1RXgaCRanwaGzAZ1NJ8bR6UHkS8y7oxKd/view?usp=drive_link' },
            ],
            'Drug Metabolism': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1-BgWTgmOJL5HCM8z5fWVT8f9_K_sc2Dx/view?usp=drive_link' },
            ],
            'Routes of Administration': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1KTA96tE61gPk-eJXxio2Yw3azp88fekE/view?usp=drive_link' },
            ],
            'Therapeutic Drug Monitoring': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1wyEUjy9gm68FAywTy_50K3R3olXoJy3p/view?usp=drive_link' },
            ],
            'Mechanism of Drug Action': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1qoR9OyIiw2zxjWRcIkQczkxH1wqqKMuP/view?usp=drive_link' },
            ],
            'Autonomic Pharmacology': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1PrIoGWDu8l_dMhKhsCt6rdM3mzQEkHxO/view?usp=drive_link' },
            ],
            'Neuro-Hormonal Transmission in the ANS': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/131P94kXaUA_QpJwOmCk6JA0jjN1uh9rS/view?usp=drive_link' },
            ],
            'ANS Regulation': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1iXowQRK3QSv7c7SeA40Wf6e4peeHJ-ME/view?usp=drive_link' },
            ],
            'Muscarinic Agonists': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1ewl6UW1dNvTD3inrwgGaK4P0umcdiuf5/view?usp=drive_link' },
            ],
            'Muscarinic Antagonists': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1nKgvELH5zzl7APQWb7SVu2THchl1HFDs/view?usp=drive_link' },
            ],
            'Sympathomimetic Drugs (Adrenergic Agonists)': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1dIDimZpbB956viIIi1R3ImdQOn9gaPKg/view?usp=drive_link' },
            ],
            'Sympatholytic Drugs (Adrenergic Blockers)': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/17rJQ-4xDNHBaS9M1mPzZ1NFfJeKdx4pH/view?usp=drive_link' },
            ],

            // Term 2
            'Management of Heart Failure': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1D0nAvId8twAg99ktNUfpls_jCV2RqpnX/view?usp=drive_link' },
            ],
            'Anti-arrhythmic Drugs': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1xnbYzfiwWb-aZyJzLZbAAx1OVM2d0RUr/view?usp=drive_link' },
            ],
            'Drugs used in Angina Treatment': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1dS4I66SBv_Weq-aStvjBdnoc7iSdybXs/view?usp=drive_link' },
            ],
            'Antihypertensive Drugs': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1pEI26LaeXDCICcfvuMZ5NctiuutXqwhH/view?usp=drive_link' },
            ],
            'Drugs used in the treatment of Hyperlipidemia': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1P_-rWcJ84JSMgSK3br0TGgvheHUzHo9W/view?usp=drive_link' },
            ],

            // Term 3
            'Anti-Emetic Drugs': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/11k6gcZuA9rxzDtTgDhK-KfDBna8E4-Ad/view?usp=drive_link' },
            ],
            'Anti-asthmatic Drugs': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1RYCu-jf44i5cBzaV0ub7yYxBxeDXM3dw/view?usp=drive_link' },
            ],
            'Drugs used in the Treatment of TB': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1tpXCu-35e17UkwJAdlX-zckvZEcvbAAB/view?usp=drive_link' },
            ],
            'Drugs used to Treat IBD': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1GtlZ-Q6QTW2l1kQJomFS1sAPGedaPG9i/view?usp=drive_link' },
            ],
            'Drugs used to Treat Common Cold': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1Mhs0UJQhg6h6Vn4X3M0RxnW8zgWZfDe9/view?usp=drive_link' },
            ],
            'Drugs used in Management of PUD': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1tJP3DEHLUF3Pj15mHywQ7ygjMhpzCYTW/view?usp=drive_link' },
            ],
            'Drugs used in Management of GERD': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1h8O8g87aB_uXa7KCdKvcHzcrEbKhg4OC/view?usp=drive_link' },
            ],
            'Drugs acting on Cough': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1OZExkLiV6hJwnkH8H4Pa58KM6Knn6Ml3/view?usp=drive_link' },
            ],
            'Use of Steroids in Respiratory Disorders': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1mlS5xwk82P11CBgvLoAn5RcYBWm4SPIj/view?usp=drive_link' },
            ],
            'Anti-fungal': [
                { title: 'Class Notes', url: 'https://drive.google.com/file/d/1JonGiZTBKIbSF0BiozJ-1tkuHY3UVDHG/view?usp=drive_link' },
            ],
            // 2nd Year Biochemistry
            'Amino Acids': [
                { title: 'Medical Biochemistry',
                    url: 'https://drive.google.com/file/d/1v9Tq9BdnkBJwwaOdu_LNLuWlNtoPJ_0J/view?usp=drive_link' },
                { title: 'Textbook of Medical Biochemistry 3rd Edition',
                    url: 'https://drive.google.com/file/d/1sn_uJm9bUHAGJMMN1kBa00s3xDGvQmj-/view?usp=drive_link' },
            ],
            'Peptides': [
                { title: 'Peptides – Class Notes',
                    url: 'https://drive.google.com/file/d/1Ksh3vQOLpDKmUDMl1XGbh9Fduc4k4Ly5/view?usp=drivesdk' },
            ],
            'Plasma Proteins': [
                { title: 'Plasma Proteins – Class Notes',
                    url: 'https://drive.google.com/file/d/1Frzabu_FWToriofedoAbdfc69drzdrlT/view?usp=drivesdk' },
            ],
             'Heamoglobin': [
                { title: 'Heamoglobin – Class Notes',
                    url: 'https://drive.google.com/file/d/1e1rEwQ5ML4X1sv0z15UbHh-_1sHYjspF/view?usp=drivesdk' },
            ],
             'Enzymes': [
                { title: 'Enzymes – Class Notes',
                    url: 'https://drive.google.com/file/d/1B3x7TvLHcNI4mSMPJ_38rFwbATSBbBm4/view?usp=drivesdk' },
            ],
             'Carbohydrates': [
                { title: 'Carbohydrates – Class Notes',
                    url: 'https://drive.google.com/file/d/1-yTJyaEihzqAVHp3Yg-dNlVavEajd4iy/view?usp=drivesdk' },
            ],
            'Lipids': [
                { title: 'Lipids – Class Notes',
                    url: 'https://drive.google.com/file/d/1h2XiP1SmMZP0j4GjB2gFgvAyClnJZJpC/view?usp=drivesdk' },
            ],
            'Minerals and Vitamins': [
                { title: 'Minerals and Vitamins – Essential Nutrients',
                    url: 'https://drive.google.com/file/d/1d72_Minerals_Vitamins.pdf/view?usp=drive_link' },
                { title: 'Vitamin Deficiencies – Clinical Manifestations',
                    url: 'https://drive.google.com/file/d/1d73_Vitamin_Deficiencies.pdf/view?usp=drive_link' },
            ],
            'Energy Metabolism and Nutrition': [
                { title: 'Class Notes ',
                    url: 'https://drive.google.com/file/d/15pML46Ci_7KUBmDW3LdXjyHR0j9fWenU/view?usp=drive_link' },
                { title: 'ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1d74_Vitamin_A.pdf/view?usp=drive_link' },
            ],
            'Micronutrients and Vitamins': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1CORi0lmfajlgnfn7bwkJ3Lk_wg5267Fv/view?usp=drive_link' },
                { title: 'Vitamin B1 - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1-syE2dxWbSt-MoOoz6pMuv8Pb-C-Ekfm/view?usp=drive_link' },
                { title: 'Vitamin B2 - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1YqeyS8GUdPaD7NlvwMXBABv7iiE-XR_b/view?usp=drive_link' },
                { title: 'Vitamin B3 - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/17QdEYEHEUDOVPNqp71NEEVVLHRY9ZtOC/view?usp=drive_link' },
                { title: 'Vitamin B5 - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1d74_Vitamin_A.pdf/view?usp=drive_link' },
                { title: 'Vitamin B6 - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1d74_Vitamin_A.pdf/view?usp=drive_link' },
                { title: 'Vitamin B7 - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1d74_Vitamin_A.pdf/view?usp=drive_link' },
                { title: 'Vitamin B9 - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1d74_Vitamin_A.pdf/view?usp=drive_link' },
                { title: 'Vitamin B12 - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1d74_Vitamin_A.pdf/view?usp=drive_link' },
                { title: 'Vitamin C - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1uI2WSHn6rwtphXNWCgaM5Yi6tDyI3Qmh/view?usp=drive_link' },
            ],
            'Fat Soluble Vitamins': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1vq4_5ecSti8MrAVxxwy5S7ZXFiD8XlRv/view?usp=drive_link' },
                { title: 'Vitamin A - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1Pcp0a2XVFOHsIZso7b2G3ie4uxErkM31/view?usp=drive_link' },
                { title: 'Vitamin D - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1WAO_UkQRjUjTN_53i61_JIXYxg0Xl3fE/view?usp=drive_link' },
                { title: 'Vitamin E - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1d75_Vitamin_C.pdf/view?usp=drive_link' },
                { title: 'Vitamin K - ToToZ Notes',
                    url: 'https://drive.google.com/file/d/1d75_Vitamin_C.pdf/view?usp=drive_link' },
            ],
            'Mineral Metabolism': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1wlmi2Zahi1kLjPt0R3r8ryZ507PFIeDA/view?usp=sharing' },
            ],
            'Renal Function, Anatomy and Blood Flow': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1sxjV0lEwXijzJyRy9HLYW72nimNjsf6X/view?usp=sharing' },
            ],
            'Mechanism of Urine Formation': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/18KuyoFxsRt0KX9QKele6nCJ18njj8cNK/view?usp=drive_link' },
            ],
            'Concentration, Dilution and Acidification': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1pUtNVOTUzyb8HuSMoNWBRC1YAXDGajMu/view?usp=drive_link' },
            ],
            'Acid-Base Balance': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1nO_y4owbkuI-Gs19LSi98yGosS_b6XZ_/view?usp=drive_link' },
            ],
            'Physiology of Micturation': [
                { title: 'Class Notes',
                    url: 'https://drive.google.com/file/d/1Usw4T_sYulovjFUObY4Uiw38sGAyCe0O/view?usp=drive_link' },
            ],
            // 'Overview of metabolism (metabolic pathways)': [
            //     { title: 'Metabolic Pathways – An Overview',
            //         url: 'https://drive.google.com/file/d/1d77_Metabolism_Overview.pdf/view?usp=drive_link' },
            //     { title: 'Integration of Metabolic Pathways',
            //         url: 'https://drive.google.com/file/d/1d78_Metabolism_Integration.pdf/view?usp=drive_link' },
            // ],
            // 'Biological Oxidation: ETC & oxidative phosphorylation': [
            //     { title: 'Electron Transport Chain – Detailed',
            //         url: 'https://drive.google.com/file/d/1d79_ETC.pdf/view?usp=drive_link' },
            //     { title: 'Oxidative Phosphorylation and ATP Synthesis',
            //         url: 'https://drive.google.com/file/d/1d80_Oxidative_Phosphorylation.pdf/view?usp=drive_link' },
            // ],
            // 'Carbohydrate metabolism: Glycolysis': [
            //     { title: 'Glycolysis – Steps and Regulation',
            //         url: 'https://drive.google.com/file/d/1d81_Glycolysis_Steps.pdf/view?usp=drive_link' },
            //     { title: 'Clinical Correlates of Glycolysis',
            //         url: 'https://drive.google.com/file/d/1d82_Glycolysis_Clinical.pdf/view?usp=drive_link' },
            // ],
            // 'Pentose phosphate pathway': [
            //     { title: 'Pentose Phosphate Pathway – NADPH and Ribose',
            //         url: 'https://drive.google.com/file/d/1d83_Pentose_Phosphate.pdf/view?usp=drive_link' },
            //     { title: 'Clinical Significance of the Pentose Phosphate Pathway',
            //         url: 'https://drive.google.com/file/d/1d84_Pentose_Clinical.pdf/view?usp=drive_link' },
            // ],
            // 'TCA cycle (krebs cycle)': [
            //     { title: 'Class Notes',
            //         url: 'https://drive.google.com/file/d/1d85_TCA_Cycle.pdf/view?usp=drive_link' },
            //     { title: 'ToToZ Notes',
            //         url: 'https://drive.google.com/file/d/1d86_TCA_Anaplerosis.pdf/view?usp=drive_link' },
            // ],
            // 'Carbohydrate metabolism: Galactose and Fructose': [
            //     { title: 'Galactose and Fructose Metabolism',
            //         url: 'https://drive.google.com/file/d/1d87_Galactose_Fructose.pdf/view?usp=drive_link' },
            //     { title: 'Inborn Errors of Galactose and Fructose Metabolism',
            //         url: 'https://drive.google.com/file/d/1d88_Inborn_Errors.pdf/view?usp=drive_link' },
            // ],
            // 'Gluconeogenesis': [
            //     { title: 'Gluconeogenesis – Pathway and Regulation',
            //         url: 'https://drive.google.com/file/d/1d89_Gluconeogenesis.pdf/view?usp=drive_link' },
            //     { title: 'Substrates and Hormonal Control of Gluconeogenesis',
            //         url: 'https://drive.google.com/file/d/1d90_Gluconeogenesis_Control.pdf/view?usp=drive_link' },
            // ],
            // 'Blood glucose homeostasis': [
            //     { title: 'Blood Glucose Homeostasis – Insulin and Glucagon',
            //         url: 'https://drive.google.com/file/d/1d91_Glucose_Homeostasis.pdf/view?usp=drive_link' },
            //     { title: 'Diabetes Mellitus – Pathophysiology and Management',
            //         url: 'https://drive.google.com/file/d/1d92_Diabetes_Mellitus.pdf/view?usp=drive_link' },
            // ],
            // 'Alcohol metabolism': [
            //     { title: 'Alcohol Metabolism – Ethanol to Acetate',
            //         url: 'https://drive.google.com/file/d/1d93_Alcohol_Metabolism.pdf/view?usp=drive_link' },
            //     { title: 'Clinical Consequences of Alcohol Metabolism',
            //         url: 'https://drive.google.com/file/d/1d94_Alcohol_Clinical.pdf/view?usp=drive_link' },
            // ],
            // 'Uronic acid pathway': [
            //     { title: 'Uronic Acid Pathway – Glucuronic Acid Synthesis',
            //         url: 'https://drive.google.com/file/d/1d95_Uronic_Acid.pdf/view?usp=drive_link' },
            //     { title: 'Role of Glucuronic Acid in Detoxification',
            //         url: 'https://drive.google.com/file/d/1d96_Glucuronic_Detox.pdf/view?usp=drive_link' },
            // ],
            // 'Glycogen metabolism': [
            //     { title: 'Class Notes',
            //         url: 'https://drive.google.com/file/d/1d97_Glycogen_Metabolism.pdf/view?usp=drive_link' },
            // ],
            'Introduction and types of variables': [
                { title: 'Variables in Public Health Research',
                    url: 'https://drive.google.com/file/d/1d99_Variables.pdf/view?usp=drive_link' },
                { title: 'Categorical vs Continuous Variables',
                    url: 'https://drive.google.com/file/d/1d100_Variables_Types.pdf/view?usp=drive_link' },
            ],
            'Tables and graphs': [
                { title: 'Data Presentation – Tables and Graphs',
                    url: 'https://drive.google.com/file/d/1d101_Tables_Graphs.pdf/view?usp=drive_link' },
                { title: 'Effective Data Visualization in Public Health',
                    url: 'https://drive.google.com/file/d/1d102_Data_Visualization.pdf/view?usp=drive_link' },
            ],
            'Measures of central tendecy': [
                { title: 'Mean, Median, and Mode – Explanation',
                    url: 'https://drive.google.com/file/d/1d103_Central_Tendency.pdf/view?usp=drive_link' },
                { title: 'Choosing the Right Measure of Central Tendency',
                    url: 'https://drive.google.com/file/d/1d104_Central_Tendency_Choice.pdf/view?usp=drive_link' },
            ],
            'Measures of spread': [
                { title: 'Measures of Dispersion – Range, Variance, SD',
                    url: 'https://drive.google.com/file/d/1d105_Spread.pdf/view?usp=drive_link' },
                { title: 'Interpreting Measures of Spread',
                    url: 'https://drive.google.com/file/d/1d106_Spread_Interp.pdf/view?usp=drive_link' },
            ],
            'probabilities': [
                { title: 'Probability Theory – Basic Concepts',
                    url: 'https://drive.google.com/file/d/1d107_Probability.pdf/view?usp=drive_link' },
                { title: 'Conditional Probability and Bayes Theorem',
                    url: 'https://drive.google.com/file/d/1d108_Bayes_Theorem.pdf/view?usp=drive_link' },
            ],
            'normal distribution': [
                { title: 'Normal Distribution – Properties and Applications',
                    url: 'https://drive.google.com/file/d/1d109_Normal_Distribution.pdf/view?usp=drive_link' },
                { title: 'Z-Scores and the Standard Normal Distribution',
                    url: 'https://drive.google.com/file/d/1d110_Z_Scores.pdf/view?usp=drive_link' },
            ],
            'significance testing': [
                { title: 'Hypothesis Testing and Significance',
                    url: 'https://drive.google.com/file/d/1d111_Significance_Testing.pdf/view?usp=drive_link' },
                { title: 'P-Values and Confidence Intervals',
                    url: 'https://drive.google.com/file/d/1d112_P_Values_CI.pdf/view?usp=drive_link' },
            ],
            'z test for one population': [
                { title: 'One-Sample Z-Test – Procedure',
                    url: 'https://drive.google.com/file/d/1d113_Z_Test_One_Sample.pdf/view?usp=drive_link' },
            ],
            'z test for two independent populations': [
                { title: 'Two-Sample Z-Test – Comparing Means',
                    url: 'https://drive.google.com/file/d/1d114_Z_Test_Two_Sample.pdf/view?usp=drive_link' },
            ],
            't test for one sample': [
                { title: 'One-Sample T-Test – When and How',
                    url: 'https://drive.google.com/file/d/1d115_T_Test_One_Sample.pdf/view?usp=drive_link' },
            ],
            't test for two samples': [
                { title: 'Two-Sample T-Test – Independent and Paired',
                    url: 'https://drive.google.com/file/d/1d116_T_Test_Two_Sample.pdf/view?usp=drive_link' },
            ],
            'Pearson product moment corraltion coefficinet': [
                { title: 'Pearson Correlation – Theory and Application',
                    url: 'https://drive.google.com/file/d/1d117_Pearson_Correlation.pdf/view?usp=drive_link' },
            ],
            'simple linear regression': [
                { title: 'Simple Linear Regression – Explanation',
                    url: 'https://drive.google.com/file/d/1d118_Linear_Regression.pdf/view?usp=drive_link' },
                { title: 'Interpreting Regression Coefficients',
                    url: 'https://drive.google.com/file/d/1d119_Regression_Interp.pdf/view?usp=drive_link' },
            ],
            'Intorduction to research': [
                { title: 'Introduction to Research Methodology',
                    url: 'https://drive.google.com/file/d/1d120_Research_Intro.pdf/view?usp=drive_link' },
                { title: 'Research Process – Steps',
                    url: 'https://drive.google.com/file/d/1d121_Research_Process.pdf/view?usp=drive_link' },
            ],
            'Research Objectives': [
                { title: 'Formulating Research Objectives',
                    url: 'https://drive.google.com/file/d/1d122_Research_Objectives.pdf/view?usp=drive_link' },
                { title: 'SMART Objectives – Guide',
                    url: 'https://drive.google.com/file/d/1d123_SMART_Objectives.pdf/view?usp=drive_link' },
            ],
            'Literature Review': [
                { title: 'Conducting a Literature Review',
                    url: 'https://drive.google.com/file/d/1d124_Literature_Review.pdf/view?usp=drive_link' },
                { title: 'Systematic Review vs Narrative Review',
                    url: 'https://drive.google.com/file/d/1d125_Systematic_Review.pdf/view?usp=drive_link' },
            ],
            'Referencing and citations': [
                { title: 'Referencing Styles – APA, Vancouver, Harvard',
                    url: 'https://drive.google.com/file/d/1d126_Referencing.pdf/view?usp=drive_link' },
                { title: 'Avoiding Plagiarism',
                    url: 'https://drive.google.com/file/d/1d127_Plagiarism.pdf/view?usp=drive_link' },
            ],
            'Sampling techniques': [
                { title: 'Sampling Methods in Public Health',
                    url: 'https://drive.google.com/file/d/1d128_Sampling.pdf/view?usp=drive_link' },
                { title: 'Sample Size Determination and Sampling Error',
                    url: 'https://drive.google.com/file/d/1d129_Sample_Size.pdf/view?usp=drive_link' },
            ],
            'Study designs': [
                { title: 'Study Designs – Cross-Sectional, Cohort, Case-Control',
                    url: 'https://drive.google.com/file/d/1d130_Study_Designs.pdf/view?usp=drive_link' },
                { title: 'Choosing the Right Study Design',
                    url: 'https://drive.google.com/file/d/1d131_Study_Design_Choice.pdf/view?usp=drive_link' },
            ],
            'Sample Size Determination': [
                { title: 'Determining Sample Size for Studies',
                    url: 'https://drive.google.com/file/d/1d132_Sample_Size_Determination.pdf/view?usp=drive_link' },
                { title: 'Power Analysis and Sample Size Calculation',
                    url: 'https://drive.google.com/file/d/1d133_Power_Analysis.pdf/view?usp=drive_link' },
            ],
            'Data analysis and ethics': [
                { title: 'Data Analysis in Public Health – Overview',
                    url: 'https://drive.google.com/file/d/1d134_Data_Analysis.pdf/view?usp=drive_link' },
                { title: 'Ethical Considerations in Research',
                    url: 'https://drive.google.com/file/d/1d135_Research_Ethics.pdf/view?usp=drive_link' },
            ],
            'Using Mendeley Referencing': [
                { title: 'Mendeley – Reference Management Guide',
                    url: 'https://drive.google.com/file/d/1d136_Mendeley.pdf/view?usp=drive_link' },
                { title: 'Mendeley for Citation and Bibliography',
                    url: 'https://drive.google.com/file/d/1d137_Mendeley_Citation.pdf/view?usp=drive_link' },
            ],
            'Introduction to Epidemiology': [
                { title: 'Introduction to Epidemiology – Core Concepts',
                    url: 'https://drive.google.com/file/d/1d138_Epi_Intro.pdf/view?usp=drive_link' },
                { title: 'Epidemiological Triad and Disease Transmission',
                    url: 'https://drive.google.com/file/d/1d139_Epi_Triad.pdf/view?usp=drive_link' },
            ],
            'Frequency Measures used in Epidemiology 2023': [
                { title: 'Frequency Measures – Incidence, Prevalence, Rates',
                    url: 'https://drive.google.com/file/d/1d140_Frequency_Measures.pdf/view?usp=drive_link' },
                { title: 'Calculating and Interpreting Epidemiology Rates',
                    url: 'https://drive.google.com/file/d/1d141_Rates_Calculation.pdf/view?usp=drive_link' },
            ],
            'Overview of study designs I': [
                { title: 'Study Designs in Epidemiology – Descriptive and Analytic',
                    url: 'https://drive.google.com/file/d/1d142_Study_Designs_I.pdf/view?usp=drive_link' },
            ],
            'Measures of association': [
                { title: 'Measures of Association – Relative Risk and Odds Ratio',
                    url: 'https://drive.google.com/file/d/1d143_Measures_Association.pdf/view?usp=drive_link' },
                { title: 'Interpreting Measures of Association',
                    url: 'https://drive.google.com/file/d/1d144_Association_Interp.pdf/view?usp=drive_link' },
            ],
            'Overview of study designs II': [
                { title: 'Advanced Study Designs in Epidemiology',
                    url: 'https://drive.google.com/file/d/1d145_Study_Designs_II.pdf/view?usp=drive_link' },
            ],
            'Concept of cause': [
                { title: 'Causality in Epidemiology – Bradford Hill Criteria',
                    url: 'https://drive.google.com/file/d/1d146_Causality.pdf/view?usp=drive_link' },
                { title: 'Establishing Causation in Public Health',
                    url: 'https://drive.google.com/file/d/1d147_Causation_Establish.pdf/view?usp=drive_link' },
            ],
            'Site A: HF Management': [
                { title: 'Heart Failure Management at NTH – Protocols',
                    url: 'https://drive.google.com/file/d/1d214_NTH_HF_Management.pdf/view?usp=drive_link' },
                { title: 'Pharmacological and Non-Pharmacological Management of HF',
                    url: 'https://drive.google.com/file/d/1d215_NTH_HF_Approach.pdf/view?usp=drive_link' },
            ],
            'Site A: ECG Interpretation': [
                { title: 'ECG Interpretation – A Practical Approach at NTH',
                    url: 'https://drive.google.com/file/d/1d216_NTH_ECG.pdf/view?usp=drive_link' },
                { title: 'Common ECG Patterns in Clinical Practice',
                    url: 'https://drive.google.com/file/d/1d217_NTH_ECG_Patterns.pdf/view?usp=drive_link' },
            ],
            'Site A: Cardiac Rehab': [
                { title: 'Cardiac Rehabilitation Programs at NTH',
                    url: 'https://drive.google.com/file/d/1d218_NTH_Cardiac_Rehab.pdf/view?usp=drive_link' },
            ],
            'Site A: COPD Care': [
                { title: 'COPD Care and Management at NTH',
                    url: 'https://drive.google.com/file/d/1d219_NTH_COPD.pdf/view?usp=drive_link' },
            ],
            'Site A: Asthma Protocol': [
                { title: 'Asthma Management Protocol at NTH',
                    url: 'https://drive.google.com/file/d/1d220_NTH_Asthma.pdf/view?usp=drive_link' },
            ],
            'Site A: Pneumonia Treatment': [
                { title: 'Pneumonia Treatment Guidelines at NTH',
                    url: 'https://drive.google.com/file/d/1d221_NTH_Pneumonia.pdf/view?usp=drive_link' },
            ],
            'Site A: AKI Protocol': [
                { title: 'AKI Management Protocol at NTH',
                    url: 'https://drive.google.com/file/d/1d222_NTH_AKI.pdf/view?usp=drive_link' },
            ],
            'Site A: CKD Management': [
                { title: 'CKD Management at NTH – A Comprehensive Approach',
                    url: 'https://drive.google.com/file/d/1d223_NTH_CKD.pdf/view?usp=drive_link' },
            ],
            'Site A: Dialysis Access': [
                { title: 'Dialysis Access – AV Fistula and Catheters at NTH',
                    url: 'https://drive.google.com/file/d/1d224_NTH_Dialysis_Access.pdf/view?usp=drive_link' },
            ],
            'Site B: HF Guidelines': [
                { title: 'Heart Failure Guidelines at Kitwe Teaching Hospital',
                    url: 'https://drive.google.com/file/d/1d225_SiteB_HF.pdf/view?usp=drive_link' },
            ],
            'Site B: EP Studies': [
                { title: 'Electrophysiology Studies at Site B',
                    url: 'https://drive.google.com/file/d/1d226_SiteB_EP.pdf/view?usp=drive_link' },
            ],
            'Site B: Device Therapy': [
                { title: 'Device Therapy for Heart Failure at Site B',
                    url: 'https://drive.google.com/file/d/1d227_SiteB_Device_Therapy.pdf/view?usp=drive_link' },
            ],
            'Site B: Open Appendectomy': [
                { title: 'Open Appendectomy Technique at Site B',
                    url: 'https://drive.google.com/file/d/1d228_SiteB_Appendectomy.pdf/view?usp=drive_link' },
            ],
            'Site B: Complicated Cholecystitis': [
                { title: 'Management of Complicated Cholecystitis at Site B',
                    url: 'https://drive.google.com/file/d/1d229_SiteB_Cholecystitis.pdf/view?usp=drive_link' },
            ],
            'Site B: Bowel Obstruction': [
                { title: 'Bowel Obstruction Management at Site B',
                    url: 'https://drive.google.com/file/d/1d230_SiteB_Bowel_Obstruction.pdf/view?usp=drive_link' },
            ],
            'Site C: Community HF': [
                { title: 'Community Heart Failure Care at Site C',
                    url: 'https://drive.google.com/file/d/1d231_SiteC_HF.pdf/view?usp=drive_link' },
            ],
            'Site C: Telemedicine': [
                { title: 'Telemedicine in Cardiology at Site C',
                    url: 'https://drive.google.com/file/d/1d232_SiteC_Telemedicine.pdf/view?usp=drive_link' },
            ],
            'Site C: Home Care': [
                { title: 'Home Care for Heart Failure Patients at Site C',
                    url: 'https://drive.google.com/file/d/1d233_SiteC_Home_Care.pdf/view?usp=drive_link' },
            ],
            'Site C: Day Surgery': [
                { title: 'Day Surgery Procedures at Site C',
                    url: 'https://drive.google.com/file/d/1d234_SiteC_Day_Surgery.pdf/view?usp=drive_link' },
            ],
            'Site A: Sepsis Protocol': [
                { title: 'Sepsis Management Protocol at NTH – Advanced',
                    url: 'https://drive.google.com/file/d/1d235_NTH6_Sepsis.pdf/view?usp=drive_link' },
            ],
            'Site A: ARDS Management': [
                { title: 'ARDS Management at NTH – Advanced Critical Care',
                    url: 'https://drive.google.com/file/d/1d236_NTH6_ARDS.pdf/view?usp=drive_link' },
            ],
            'Site B: Sepsis Management': [
                { title: 'Sepsis Management at Kitwe – Advanced',
                    url: 'https://drive.google.com/file/d/1d237_SiteB6_Sepsis.pdf/view?usp=drive_link' },
            ],
            'Site B: ARDS Protocol': [
                { title: 'ARDS Protocol at Site B – Advanced',
                    url: 'https://drive.google.com/file/d/1d238_SiteB6_ARDS.pdf/view?usp=drive_link' },
            ],
            'Site C: Community Critical Care': [
                { title: 'Community Critical Care at Site C – Advanced',
                    url: 'https://drive.google.com/file/d/1d239_SiteC6_Critical_Care.pdf/view?usp=drive_link' },
            ],
            'Site C: Sepsis Care': [
                { title: 'Sepsis Care in Community Settings at Site C',
                    url: 'https://drive.google.com/file/d/1d240_SiteC6_Sepsis_Care.pdf/view?usp=drive_link' },
            ],
            'Heart Failure': [
                { title: 'Heart Failure – Pathophysiology and Treatment',
                    url: 'https://drive.google.com/file/d/1d241_Heart_Failure.pdf/view?usp=drive_link' },
                { title: 'Heart Failure – Clinical Case Discussions',
                    url: 'https://drive.google.com/file/d/1d242_Heart_Failure_Cases.pdf/view?usp=drive_link' },
            ],
            'Arrhythmias': [
                { title: 'Arrhythmias – Mechanisms and Management',
                    url: 'https://drive.google.com/file/d/1d243_Arrhythmias.pdf/view?usp=drive_link' },
                { title: 'Atrial Fibrillation – Diagnosis and Treatment',
                    url: 'https://drive.google.com/file/d/1d244_Atrial_Fibrillation.pdf/view?usp=drive_link' },
            ],
            'Ischemic Heart Disease': [
                { title: 'Ischemic Heart Disease – Pathophysiology',
                    url: 'https://drive.google.com/file/d/1d245_IHD.pdf/view?usp=drive_link' },
                { title: 'Acute Coronary Syndrome – Management',
                    url: 'https://drive.google.com/file/d/1d246_ACS.pdf/view?usp=drive_link' },
            ],
            'COPD': [
                { title: 'COPD – Diagnosis and Management',
                    url: 'https://drive.google.com/file/d/1d247_COPD.pdf/view?usp=drive_link' },
                { title: 'COPD Exacerbations – Management Protocol',
                    url: 'https://drive.google.com/file/d/1d248_COPD_Exacerbations.pdf/view?usp=drive_link' },
            ],
            'Asthma': [
                { title: 'Asthma – Pathophysiology and Treatment',
                    url: 'https://drive.google.com/file/d/1d249_Asthma.pdf/view?usp=drive_link' },
                { title: 'Acute Asthma Management – Clinical Approach',
                    url: 'https://drive.google.com/file/d/1d250_Asthma_Acute.pdf/view?usp=drive_link' },
            ],
            'Pneumonia': [
                { title: 'Pneumonia – Community-Acquired and Hospital-Acquired',
                    url: 'https://drive.google.com/file/d/1d251_Pneumonia.pdf/view?usp=drive_link' },
                { title: 'Pneumonia Treatment – Antibiotic Guidelines',
                    url: 'https://drive.google.com/file/d/1d252_Pneumonia_Antibiotics.pdf/view?usp=drive_link' },
            ],
            'AKI': [
                { title: 'Acute Kidney Injury – Diagnosis and Management',
                    url: 'https://drive.google.com/file/d/1d253_AKI.pdf/view?usp=drive_link' },
                { title: 'AKI – Clinical Case Presentations',
                    url: 'https://drive.google.com/file/d/1d254_AKI_Cases.pdf/view?usp=drive_link' },
            ],
            'CKD': [
                { title: 'Chronic Kidney Disease – Staging and Management',
                    url: 'https://drive.google.com/file/d/1d255_CKD.pdf/view?usp=drive_link' },
                { title: 'CKD Complications – Anemia, Bone Disease, and Electrolytes',
                    url: 'https://drive.google.com/file/d/1d256_CKD_Complications.pdf/view?usp=drive_link' },
            ],
            'Glomerular Diseases': [
                { title: 'Glomerular Diseases – Pathophysiology and Diagnosis',
                    url: 'https://drive.google.com/file/d/1d257_Glomerular.pdf/view?usp=drive_link' },
                { title: 'Nephrotic vs Nephritic Syndromes',
                    url: 'https://drive.google.com/file/d/1d258_Nephrotic_Nephritic.pdf/view?usp=drive_link' },
            ],
        };

        /* ============================================================
           IN-APP DOCUMENT VIEWER MAP
           Maps a topic name (must match EXACTLY the topic string in
           courseData / siteCourses) to a document id in doc.html
           ============================================================ */
        const docViewerMap = {
    // ============ ANATOMY 3 (already present) ============
    'Pelvic Osteology': 'pelvis-bones',
    'Pelvic Musculature': 'pelvis-muscles',
    'Pelvic Neurovasculature': 'pelvis-supply',
    'Male Gross': 'male-gross',
    'Female Gross': 'female-gross',
    'Male Histology': 'male-histology',
    'Female Histology': 'female-histology',
    'Lower Limb Osteology': 'lowerlimb',
    'Thigh': 'thigh',
    'Leg': 'leg',
    'Foot': 'foot',
    'Lower Limb Neurovasculature': 'lowerlimb-nv',
    'Upper limb Osteology': 'upperlimb',
    'Arm and Shoulder': 'arm-shoulder',
    'Forearm': 'forearm',
    'Hand': 'hand',
    'Upper limb Neurovasculature': 'upperlimb-nv',
    'Head Osteology': 'skull',
    'Head Musculature': 'head-musculature',
    'Head Neurovasculature': 'head-neuro',
    'The Eye': 'eye',
    'The Ear': 'ear',
    'Neck Musculature': 'neck-muscle',
    'Central Nervous System': 'cns',
    'Peripheral Nervous System': 'pns',
    'Brain': 'brain',
    'BrainStem': 'brainstem',

    // ============ PATHOLOGY 3 ============
    'Disorders of the Male Reproductive System': 'path3-male-repro',
    'Female Reproductive System Pathology': 'path3-female-repro',
    'Liver Pathology': 'path3-liver',
    'Skin Pathology': 'path3-skin',
    'Renal Pathology': 'renal-path',
    'CNS Pathology': 'cns-path',
    'PATHOLOGY OF BONES, JOINTS, MUCLES AND TUMOURS': 'path3-bones-joints',

    // ============ THERAPEUTICS 3 ============
    'Drugs affecting fertility and reproduction': 'ther3-fertility',
    'Drugs used in Infertility and Management of cancer related to the reproductive system': 'ther3-infertility',
    'Tocolytics and oxytocic drugs': 'ther3-tocolytics',
    'Adrenal steroids and related drugs': 'ther3-adrenal',
    'Anti - diabetic drugs': 'ther3-diabetic',
    'Thyroid drugs': 'ther3-thyroid',
    'Rheumatoid arthritic drugs': 'ther3-ra',
    'Anti-Gout drugs': 'ther3-gout',
    'Principles of chemotherapy': 'ther3-chemo',
    'Anti-bacterial drugs (cell wall & protein synthesis inhibitors)': 'ther3-antibac1',
    'Anti-bacterial drugs (anti-folate)': 'ther3-antibac2',
    'Anti-bacterial drugs (Quinolone)': 'ther3-antibac3',
    'Anti-mycobacterial drugs': 'ther3-mycobact',
    'Anti-fungal drugs': 'ther3-antifungal',
    'Antiretroviral': 'ther3-art',
    'antiviral': 'ther3-antiviral',
    'drugs used in parkinsons': 'ther3-parkinsons',
    'Antidepressants': 'ther3-antidep',
    'drugs used in epilepsy': 'ther3-epilepsy',
    'anesthetic drugs': 'ther3-anesthesia',
    'antipsychotics': 'ther3-antipsych',

    // ============ BIOCHEMISTRY 3 ============
    'Overview of metabolism (metabolic pathways)': 'bio3-metab-overview',
    'Biological Oxidation: ETC & oxidative phosphorylation': 'bio3-etc',
    'Carbohydrate metabolism: Glycolysis': 'bio3-glycolysis',
    'Pentose phosphate pathway': 'bio3-ppp',
    'TCA cycle (krebs cycle)': 'bio3-tca',
    'Carbohydrate metabolism: Galactose and Fructose': 'bio3-gal-fru',
    'Gluconeogenesis': 'bio3-gluconeo',
    'Blood glucose homeostasis': 'bio3-glucose',
    'Alcohol metabolism': 'bio3-alcohol',
    'Uronic acid pathway': 'bio3-uronic',
    'Glycogen metabolism': 'bio3-glycogen',
    'Lipid metabolism': 'bio3-lipid',
    'Fatty acid synthesis': 'bio3-fa-synth',
    'Lipoprotein (transport of fatty acids/triglycerides)': 'bio3-lipoprot',
    'Synthesis of triglycerides': 'bio3-tg-synth',
    'Beta Oxidation of fatty acids': 'bio3-beta-ox',
    'Ketogenesis and ketolysis': 'bio3-keto',
    'Cholesterol synthesis': 'bio3-chol-synth',
    'Regulation of cholesterol synthesis': 'bio3-chol-reg',
    'Synthesis of bile acids and bile salts': 'bio3-bile',
    'Protein metabolism': 'bio3-protein',
    'Protein digestion process': 'bio3-prot-digest',
    'Amino acid metabolism': 'bio3-aa-metab',
    'Transamination and Deamination': 'bio3-trans-deam',
    'Urea cycle': 'bio3-urea',
    'Inborn errors of metabolism': 'bio3-iem',
    'Effect of ammonia in the system': 'bio3-ammonia',
    'PKU (phenylketonuria)': 'bio3-pku',
    'Alkaptonuria': 'bio3-alkapt',
    'DKA (diabetic ketoacidosis)': 'bio3-dka',
    'Cholithiasis (gall stones)': 'bio3-gallstones',
    'Excess glutamine': 'bio3-glutamine',
    'Nucleotide Metabolism': 'nucleotide',
    'Central Dogma of a Cell: DNA Replication': 'bio3-replication',
    'DNA Damages and DNA Repair Mechanism': 'bio3-dna-repair',
    'Transcription and RNA Processing': 'bio3-transcription',
    'Translation (Synthesis of Protein)': 'bio3-translation',
    'Control of Gene Expression in Prokaryotes & Eukaryotes': 'bio3-gene-expr',
    'Genetic Recombination & Medicine': 'bio3-recombination',
    'Genetic Techniques & Its Uses in Medicine': 'bio3-genetic-tech',

    // 2nd year biochemistry 
    'Amino Acids': 'Amino-Acids',
    'Peptides': 'peptides',
    'Plasma Proteins': 'Plasma-Proteins',
    'Enzymes': 'enzymes',
    'Heamoglobin': 'Hb',
    'Lipids': 'lipids',
    'Carbohydrates': 'carbohydrates1',
    'Nucleic Acids': 'nucleic-acids1',

    // Term 1
'Common Terminologies Used in Pharmacology': 'terminologies',
'Membrane Transport and Absorption': 'membrane-transport',
'Introduction to Pharmacokinetics and Pharmacodynamics': 'pk-pd-intro',
'Bioavailability & First-Pass Elimination': 'bioavailability-fpe',
'Drug Distribution': 'drug-distribution',
'Drug Excretion': 'drug-excretion',
'Drug Metabolism': 'drug-metabolism',
'Routes of Administration': 'routes-admin',
'Therapeutic Drug Monitoring': 'tdm',
'Mechanism of Drug Action': 'mechanism-action',
'Autonomic Pharmacology': 'autonomic-pharm',
'Neuro-Hormonal Transmission in the ANS': 'ans-neurohormonal',
'ANS Regulation': 'ans-regulation',
'Muscarinic Agonists': 'muscarinic-agonists',
'Muscarinic Antagonists': 'muscarinic-antagonists',
'Sympathomimetic Drugs (Adrenergic Agonists)': 'sympathomimetics',
'Sympatholytic Drugs (Adrenergic Blockers)': 'sympatholytics',

// Term 2
'Management of Heart Failure': 'heart-failure',
'Anti-arrhythmic Drugs': 'antiarrhythmics',
'Drugs used in Angina Treatment': 'angina',
'Antihypertensive Drugs': 'antihypertensives',
'Drugs used in the treatment of Hyperlipidemia': 'hyperlipidemia',

// Term 3
'Anti-Emetic Drugs': 'antiemetics',
'Anti-asthmatic Drugs': 'antiasthmatics',
'Drugs used in the Treatment of TB': 'tb-drugs',
'Drugs used to Treat IBD': 'ibd-drugs',
'Drugs used to Treat Common Cold': 'common-cold',
'Drugs used to Management of PUD': 'pud',
'Drugs used to Management of GERD': 'gerd',
'Drugs acting on Cough': 'cough-drugs',
'Use of Steroids in Respiratory Disorders': 'resp-steroids',
'Anti-fungal': 'antifungals',
    


'Introduction to Bacteriology': 'bact-intro',
    'Microscopy and Cell': 'micro-cell',
    'Principles and Practice of Lab science': 'lab-sci',
    'Introduction to medical Parasitology': 'para-intro',
    'Introduction to Virology': 'viro-intro',
    'Introduction to Heamatology': 'haem-intro',
    'Clinical Chemistry Introduction': 'clin-chem',

'Pulmonary Function Asessments': 'pft',
    'Laboratory Diagnosis of Pulmonary Microbial Infection': 'pulm-inf-dx',
    'Cardiac Function Assessment': 'cft',
    'Lab Diagnosis of Pulmonary TB': 'pulm-tb-dx',
    'Heamotological Examination and their intepretation': 'haem-exam',
    'PCR and Immunodiagnostics': 'pcr-immuno',


        'Heamotological Infection': 'haem-inf',
    'Stool Examination fr Fungal Infections': 'stool-fungal',
    'Stool examination for Parasitic Infections': 'stool-parasitic',
    'Saliva examination': 'saliva-exam',
    'Urine Examination': 'urine-exam',
    'Liver functions tests': 'lft',


    // 2nd year therapeutics
    '': '',
    '': '',
    '': '',
    '': '',
    '': '',
    '': '',

    // 2nd year physiology
    // Term 1 Topics with IDs
'Introduction to Physiology': 'introduction-to-physiology1',
'Cells and its Components': 'cells-and-its-components1',
'Cells and Tissues': 'cells-and-tissues1',
'Membrane Transport': 'membrane-transport1',
'Smooth Muscle': 'smooth-muscle1',
'Skeletal Muscle Tissue': 'skeletal-muscle-tissue1',
'Cardiac Muscle': 'cardiac-muscle1',
'Nerve Tissue': 'nerve-tissue1',
'Synapse': 'synapse1',
'Action Potential': 'action-potential1',
'Muscle Tissue Disorders': 'muscle-tissue-disorders1',
'Body Fluids': 'body-fluids1', // Note: typo preserved as 'flus' — should probably be 'body-fluids'
'Pathophysiology of Diarrhoea': 'pathophysiology-of-diarrhoea1',
    
            // Pathology 2nd year 
    'Introduction to Pathology': 'intro-pathology',
    'Cell Injury and Cell Death': 'cell-injury',
    'Inflammation': 'inflammation',
    'Heamodynamic Disorders': 'hemodynamic',
    'Neoplasms': 'neoplasms',
    'GIT Pathology': 'git-pathology',
    'Encdocrine Pathology': 'endocrine-pathology',

    // anatomy 2nd Year 
    // Embryology (embryology2)

    'Introduction to Conception': 'intro-conception',
    'Ovulation and Menstruation': 'ovulation-menstruation',
    'Gametogenesis': 'gametogenesis',
    'Fertilization in Humans': 'fertilization',
    'Cell Division': 'cell-division',
    '2nd Week of Dev': 'week-2-dev',
    '3rd Week of Development': 'week-3-dev',
    '4th Week of Dev': 'week-4-dev',
    'Teratology': 'teratology',
    'Placenta and Twinning': 'placenta-twinning',
    'Heart Development': 'heart-dev',
    'Blood Vessels Development': 'blood-vessels-dev',
    'Pharyngeal Apparatus': 'pharyngeal-apparatus',
    'Embryology of the Digestive System Part 1': 'digestive-embryo-1',
    'Embryology of the Digestive System Part 2': 'digestive-embryo-2',

// Histology (histology2)

    'Histological Techniques': 'histo-techniques',
    'Epithelial Tissue': 'epithelial-tissue',
    'Bone Tissue': 'bone-tissue',
    'Adipose Tissue': 'adipose-tissue',
    'Cartilage Tissue': 'cartilage-tissue',
    'Muscle Tissue': 'muscle-tissue',
    'Nerve Tissue': 'nerve-tissue',
    'Skin': 'skin',
    'Blood Vessel Histology': 'blood-vessel-histo',
    'Heart Histology': 'heart-histo',
    'Upper Respiratory Histology': 'upper-resp-histo',
    'Lower Respiratory Tract Histology': 'lower-resp-histo',
    'Esophagus': 'esophagus',
    'Stomach': 'stomach',
    'Small & Large Bowels': 'sm-lg-bowels',
    'Rectum & Anal Canal': 'rectum-anal-canal',
    'Accessory Organos of the GIT': 'accessory-git-organs',

// Gross Anatomy (gross2)

    'Anatomical Terminologies': 'anatomical-terminologies',
    'Vertebra Column': 'vertebra-column',
    'Muscles of the Back': 'back-muscles',
    'Joints': 'joints',
    'Muscles': 'muscles',
    'Axial Skeleton': 'axial-skeleton',
    'Appendicular Skeleton': 'appendicular-skeleton',
    'Major Blood Vessels': 'major-blood-vessels',
    'Lungs Pleura Bronchial Tree': 'lungs-pleura-bronchial',
    'Thoracic Wall & Rib Cage': 'thoracic-wall-ribs',
    'Lymphatic System': 'lymphatic-system',
    'Intercostal Spaces and Diaphragm': 'intercostal-diaphragm',
    'Mediastinum': 'mediastinum',
    'Nasal Cavity': 'nasal-cavity',
    'Spleen': 'spleen',
    'Stomach': 'stomach',
    'Oral Cavity': 'oral-cavity',
    'Anterior Abdominal Wall': 'anterior-abdominal-wall',
    'Inguinal Canal': 'inguinal-canal',
    'Pancreas': 'pancreas',
    'Small Intestines': 'small-intestines',
    'Large Intestines': 'large-intestines',
    'Rectum And Anal Canal': 'rectum-anal-canal',
    'Liver & Gall Bladder': 'liver-gall-bladder',
    'Abdominal Esophagus': 'abdominal-esophagus',
    'Peritoneum': 'peritoneum',
    '': '',
    '': '',
    '': '',
    '': '',

    // ============ PHYSIOLOGY 3 ============
    'Introduction to Endocrine System': 'physio3-intro-end',
    'Thyroid Gland': 'physio3-thyroid',
    'Parathyroid Gland': 'physio3-parathyroid',
    'Adrenal Glands': 'physio3-adrenal',
    'Growth Hormone': 'physio3-gh',
    'ADH': 'physio3-adh',
    'Introduction to the nervous system': 'physio3-ns-intro',
    'Sensory Receptors': 'physio3-receptors',
    'Somatic Sensations': 'physio3-somatic',
    'Sensory Disturbances': 'physio3-sensory-dist',
    'Physiology of Pain': 'physio3-pain',
    'Ascending Tracts': 'physio3-asc',
    'Descending Tracts': 'physio3-desc',
    'CNS Lesions': 'physio3-cns-lesions',
    'Reflexes': 'physio3-reflexes',
    'Renal Function, Anatomy and Blood Flow': 'renal-physio',
    'Mechanism of Urine Formation': 'physio3-urine',
    'Concentration, Dilution and Acidification': 'physio3-conc',
    'Acid-Base Balance': 'physio3-acidbase',
    'Physiology of Micturation': 'physio3-micturition',

    // ============ PUBLIC HEALTH 3 ============
    'Introduction to Epidemiology': 'ph3-epi-intro',
    'Frequency Measures used in Epidemiology 2023': 'ph3-frequency',
    'Overview of study designs I': 'ph3-designs1',
    'Measures of association': 'ph3-association',
    'Overview of study designs II': 'ph3-designs2',
    'Concept of cause': 'ph3-causality',
    'Principles_Terms_and_Concerpts_of_Infectious_Diseases_Epidemiology': 'ph3-infectious',
    'Natural_History_of_Disease_&_Concerpts_of_Disease_Prevention': 'ph3-natural-history',
    'Immunisation & Vaccination': 'ph3-immunization',
    'Intorduction to research': 'ph3-research-intro',
    'Research Objectives': 'ph3-research-obj',
    'Literature Review': 'ph3-lit-review',
    'Referencing and citations': 'ph3-referencing',
    'Sampling techniques': 'ph3-sampling',
    'Study designs': 'ph3-study-designs',
    'Sample Size Determination': 'ph3-sample-size',
    'Data analysis and ethics': 'ph3-data-ethics',
    'Using Mendeley Referencing': 'ph3-mendeley',
    'Introduction and types of variables': 'ph3-variables',
    'Tables and graphs': 'ph3-tables',
    'Measures of central tendecy': 'ph3-central',
    'Measures of spread': 'ph3-spread',
    'probabilities': 'ph3-prob',
    'normal distribution': 'ph3-normal',
    'significance testing': 'ph3-signif',
    'z test for one population': 'ph3-z1',
    'z test for two independent populations': 'ph3-z2',
    't test for one sample': 'ph3-t1',
    't test for two samples': 'ph3-t2',
    'Pearson product moment corraltion coefficinet': 'ph3-pearson',
    'simple linear regression': 'ph3-regression',

    // ============ LAB SCIENCE 3 ============
    'Laboratory Diagnosis of Disorders of the Adrenal Glands': 'lab3-testes',
    'Laboratory Diagnosis of Non-Infectious Disorders Male': 'lab3-male-noninf',
    'Laboratory Diagnosis of Endocrine Disorders of the Thyroid Gland and Pancreas': 'lab3-thyroid',
    'Laboratory Investigations for Infectious Diseases of the Male Reproductive System': 'lab3-male-inf',
    'Laboratory Diagnosis of Disorders of the Pituitary Gland': 'lab3-pituitary',
    'Laboratory Diagnosis of Disorders of the Testes & Adrenal Glands': 'lab3-testes',
    'Laboratory Diagnosis of Non-Infectious Diseases of Female Reproductive System': 'lab3-female-noninf',
    'Principles of Hormonal Assays': 'lab3-Assay',

    'Examination of the Synovial Fluid': 'lab3-synovial',
    'Laboratory Investigations for Non-Infectious Diseases of the Skin': 'lab3-skin-noninf',
    'Laboratory Investigations in Non-Infectious Diseases of the Musculoskeletal System': 'lab3-msk-noninf',
    'Parasitic Infections of the CNS': 'lab3-cns-parasites',
    'The Cerebral Spinal Fluid Examination': 'lab3-csf',
    'Laboratory Investigation of Infectious Diseases of the Skin': 'lab3-skin-inf',
    'Laboratory Investigations for Bacterial and Fungal Infections': 'lab3-bact-fungal',
    // 'Laboratory Investigations for Bacterial and Fungal Infections Part 2': 'lab3-bact-fungal2',

    'Laboratory Investigations for Infections of the Musculoskeletal System': 'lab3-msk-inf',
    'Malignant and Hemorrhagic Conditions of the CNS': 'lab3-cns-malig',
    'Non-Infectious and Degenerative CNS Conditions': 'lab3-cns-degen',
    'Reticuloendothelial System and Parasitic Infections Laboratory': 'lab3-res',
    'Viral Infections of the CNS': 'lab3-viral-cns',

    // 4TH yEAR sURGERY 
            'PUD, GERD & Gastritis': 'PUD',                          // → pud (Peptic Ulcer Disease)
'Acute Appendicitis': 'appendicitis',                     // → appendicitis
'GIT Bleeding': 'GIT-BLEEDING',                           // → git-bleeding
'Abdominal Trauma': 'abdominal-trauma',                   // → abdominal-trauma
'Gall Bladder & Billiary Tree': '',                       // ⚠️ No image section — not in image doc
'Intestinal Obstruction by Dr. Mwila': 'intestinal-obstruction',   // → intestinal-obstruction
'Intestinal Obstruction by Dr. Mulenga': 'intestinal-obstruction', // → same topic, same id
'Gastric Cancers': '',                                    // ⚠️ No image section
'Esophageal Cancers': '',                                 // ⚠️ No image section
'Anal Pain': 'anal-pain',                                 // → anal-pain
'Pancreatitis': 'pancreatitis',                           // → pancreatitis
'Groin Hernia': 'groin-hernias',                          // → groin-hernias
'Ventral Hernia': 'ventral-hernias',                      // → ventral-hernias

'Venous Diseases': 'venous-disease',                      // → venous-disease
'Peripheral Vascular Diseases': 'pvd',                    // → pvd
'Surviving Sepsis': '',                                   // ⚠️ No image section
'Fluid & Electrolytes': 'fluids-electrolytes',            // → fluids-electrolytes

'Septic Arthritis': 'septic-arthritis',                   // → septic-arthritis
'Fractures': 'fractures',                                 // → fractures
'Surgical Soft Tissue Infection': 'ssti',                 // → ssti
'Joint Dislocations': '',                                 // ⚠️ No image section (only in Drive links)
'Osteomyelytis': '',                                      // ⚠️ No image section (only in Drive links)

'Neurological  Examination': '',                          // ⚠️ No image section (only in Drive links)

'Approach to Thoracic Chest Trauma': 'chest-trauma',      // → chest-trauma

'Burns': 'burns',                                         // → burns
'Diabetic Foot': 'diabetic-foot',                         // → diabetic-foot

'Breast Cancer': 'breast-cancer',                         // → breast-cancer
'Thyroid Cancers': 'thyroid-tumours',                     // → thyroid-tumours
'Testicular Swelling': 'testicular-swelling',             // → testicular-swelling
'Prostate Cancer': 'prostate-cancer',                     // → prostate-cancer
'Benign Breast Changes': '',                              // ⚠️ No image section (only in Drive links)
'BPH': 'bph',                                             // → bph
'UTI & Urethritis': '', 

'COPD': 'copd',
'Pulmonary Embolism': 'pulmonary_embolism',
'Pleura Effusions': 'pleura_effusions',
'Pleura Effusions & Empyema': 'pleura_effusions_empyema',
'Pneumonia': 'pneumonia',
'TB': 'tb',

'ECG Interpretation': 'ecg_interpretation',
'Heart Failure': 'heart_failure',
'Rheuatic Fever': 'rheumatic_fever',
'Shock': 'shock',
'ABG Interpretaiton': 'abg_interpretation',

'AKI & CKD': 'aki_ckd',
'Diagnostic Renal Disease': 'diagnostic_renal_disease',

'Acute Liver Disease': 'acute_liver_disease',
'Chronic Liver Disease': 'chronic_liver_disease',
'Viral Hepatitis B Infection': 'viral_hepatitis_b',

'Approach To Unconcious Patient': 'approach_unconscious_patient',
'CVA': 'cva',

'Rheumatoid Arthritis': 'rheumatoid_arthritis',

'Karposis Sarcoma': 'kaposis_sarcoma',
'Organophosphate Poisoning': 'organophosphate_poisoning',
'HIV': 'hiv',
'Drug-Resistant TB': 'drug_resistant_tb',
'MDR-TB': 'mdr_tb',
'Jaundice and Paracetamol Poisoning': 'jaundice_paracetamol_poisoning',
'Jaundice': 'jaundice',
'HHS': 'hhs',
'Asthma': 'asthma',
'Sickle Cell Disease': 'sickle_cell_disease',
'DKA': 'dka',
'Hypertension': 'hypertension',
'CKD': 'ckd',
'Guillain Barre Syndrome': 'guillain_barre_syndrome',
// ⚠️ No image section (only in Drive links)
};

        const TOPIC_MAP = {
            'Olfactory Nerve':                '1',
            'Optic Nerve':                    '2',
            'Oculomotor, Trochlear & Abducens Nerves': '3',
            'Ophthalmic Nerve':               '5a',
            'Maxillary Nerve':                '5b',
            'Mandibular Nerve':               '5c',
            'Facial Nerve':                   '7',
            'Vestibulocochlear Nerve':        '8',
            'Glossopharyngeal Nerve':         '9',
            'Vagus Nerve':                    '10',
            'Accessory Nerve':                '11',
            'Hypoglossal Nerve':              '12',
            'Cranial Nerves Overview':        'overview',
            'BrainStem':                      'brainstem',
            'Medial View of the Brains':      'medial-view-brain',
            'Lateral View of the Brains':     'lateral-view-brain',
            'Horizontal View of the Brains':  'horizontal-view-brain',
            'Basal View of the Brains':       'basal-view-brain',
            'Superior View of the Skull':     'sup-view-skull',
            'Midsagittal View of the Skull':  'midsag-view-skull',
            'Anterior Lateral View of the Skull': 'ant-view-skull',
            'Posterior LateraL View of the Skull': 'post-view-skull',
            'Calvaria':                       'calvaria',
            'Ethmoid Bone':                   'ethmoid',
            'Sphenoid Bone':                  'sphenoid',
            'Temporal Bone':                  'temporal',
            'Mandible':                       'mandible',
            'Arteres of the Brain':           'brain-arteries',
            'CSF FLOW':                       'csf-flow',
            'Masseter Muscle':                'masseter',
            'Temporal Muscle':                'temporal-muscle',
            'Lateral Pterygoid Muscle':       'later-pter',
            'Medial Pterygoid Muscle':        'medial-techproper',
            'Muscles of Mastication':         'mastication',
            'Muscles of the Tongue':          'toungue-muscles',
            'Cerebellum': 'cerebellum',
            'Thalamus': 'thalamus',
            'Medial View of the Brains': 'medial-view-brain',
            'Lateral View of the Brain': 'lateral-view-brain',
            'Horizontal View of the Brains': 'horizontal-view-brain',
            'Basal View of the Brains': 'basal-view-brain',
            'Cerebral Cortex': 'cortex',
            'Overview of Bones of the Upper Limb':          'overview_upper_bones',
            'Carpal Bones':          'carpal_bones',
            'Metacarpal Bones':          'metacarpal_bones',
            'Bones of the Hand':          'hand_bones',
            'Phalanges':          'phalanges',
            'Radius & Ulna':          'radius_ulna',
            'Scapula & Humerus':          'scapula_humerus',
            'Arteries of the Upper Limb': 'arteries_upper_limb',
            'Axillary Artery': 'axillary_artery',
            'Brachial Plexus': 'brachial_plexus',
            'Elbow & Forearm': 'elbow_forearm',
            'Hand Neurovasculature': 'hand_neurovasculature',
            'Main Nerves': 'main_nerves',
            'Median Nerve': 'median_nerve',
            'Musculocutaneous Nerve': 'musculocutaneous_nerve',
            'Radial Nerve': 'radial_nerve',
            'Upper Arm Neurovasculature': 'upper_arm_neurovasculature',
            'Veins': 'veins_lowerlimb',
            'Anatomic Snuffbox': 'anatomic_snuffbox',
            'Hand Muscles': 'hand_muscles',
            'Metacarpal Muscles': 'metacarpal_muscles',
            'Arm Muscles': 'arm_muscles',
            'Rotator Cuff': 'rotator_cuff',
            'Shoulder Muscles': 'shoulder_muscles',
            'Anterior Forearm': 'anterior_forearm',
            'Cubital Fossa': 'cubital_fossa',
            'Posterior Forearm': 'posterior_forearm',
            'Central Plantar': 'central_planter',
            'Central Sole': 'central_sole',
            'Dorsum Muscles': 'dorsum_muscles',
            'Lateral Plantar': 'lateral_planter',
            'Lateral Sole': 'lateral_sole',
            'Lumbrical Muscles': 'lumbrical_muscles',
            'Medial Plantar': 'medial_planter',
            'Medial Sole': 'medial_sole',
            'Overall Foot Muscles': 'overall_foot_muscles',
            'Anterior-Lateral Leg': 'anterior_lateral_leg',
            'Posterior Leg': 'posterior_leg',
            'Arteries': 'lower_extremity_arteries',
            'Foot Supply': 'foot_supply',
            'Iliohypogastric Nerve': 'iliohypogastric',
            'Ilioinguinal Nerve': 'ilioinguinal',
            'Lower Leg Supply': 'lower_leg_supply',
            'Nerves': 'nerves_lowerlimb',
            'Veins': 'veins_lowerlimb',
            'Bones of the Foot': 'bones_foot',
            'Bones of the Leg': 'bones_leg',
            'Femur & Hip': 'femur',
            'Osteology Overview': 'osteology_overview_lowerlimb',
            'Adductor Canal': 'adductor_canal',
            'Anterior Thigh': 'anterior_thigh',
            'Medial Thigh': 'medial_thigh',
            'Overall Thigh Muscles': 'overall_thigh_muscles',
            'Posterior Thigh': 'posterior_thigh',
            'Femoral Artery': 'femoral_arteries',
            
            
            
            'Intro to Pathology Videos': 'intro-patho',
            'Pathoma Videos': 'inflammation',
            'GIT Pathology': 'git-pathology',
            'Pathoma Videos GIT Pathology': 'accessory_organs_git',
            'Pathoma Female Reproductive System': 'female-reprod',

            
            
            



        };
