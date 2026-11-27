// Romantic Website Configuration for Tarun & Shakshi
const CONFIG = {
    boyName: "Tarun",
    girlName: "Shakshi",
    adminPin: "143", // Secret PIN to open Tarun's portal (Default: 143)
    whatsappNumber: "", // e.g. "919876543210" (Set via Secret Settings or directly here)
    webhookUrl: "", // Optional Formspree or Discord/Telegram Webhook URL for silent cloud notifications

    // Romantic Questions List
    questions: [
        {
            id: "q1",
            type: "choice",
            title: "Sach sach batana Shakshi...",
            question: "Jab pehli baar humari baat hui thi, tab tumhare dil me kya ghanti baji thi? 😉",
            options: [
                { text: "Ye ladka thoda cute hai! 😍", icon: "✨" },
                { text: "Pata nahi kyu, par laga koi apna sa hai ❤️", icon: "🌸" },
                { text: "Shuru me thoda akdu laga tha sach bolu toh 😜", icon: "🙈" },
                { text: "Laga ki yeh meri life ka sabse special insaan banega 💫", icon: "🌟" }
            ],
            allowCustom: true,
            customPlaceholder: "Ya kuch aur socha tha? Sach likho yahan..."
        },
        {
            id: "q2",
            type: "text",
            title: "A Sweet Memory 💭",
            question: "Hamari aisi konsi memory hai jo yaad aate hi tumhare chehre pe bina baat ki smile aa jaati hai?",
            placeholder: "Wo late night baatein, wo choti choti nok-jhok, ya koi khaas pal... yahan likho ❤️",
            minWords: 3
        },
        {
            id: "q3",
            type: "card-select",
            title: "Dream Date with Tarun 🥂",
            question: "Agar hume kisi dream date pe jana ho, toh Shakshi ki perfect date kya hogi?",
            options: [
                {
                    id: "drive",
                    title: "Late Night Drive 🚗",
                    desc: "Khaali sadak, soft romantic gaane, thandi hawa & roadside garam chai.",
                    tag: "Cozy & Wild"
                },
                {
                    id: "dinner",
                    title: "Candlelight Dinner 🕯️",
                    desc: "Under the stars, delicious food, deep eye contacts & slow dancing.",
                    tag: "Romantic Classic"
                },
                {
                    id: "movie",
                    title: "Cuddle Movie Night 🛋️",
                    desc: "Comfy blanket, popcorn, tumhare sar mere shoulder par & peaceful vibe.",
                    tag: "Pure Comfort"
                },
                {
                    id: "beach",
                    title: "Beach Sunset Walk 🌅",
                    desc: "Lehron ki aawaz, haathon me haath, aur bas tum aur main.",
                    tag: "Magical"
                }
            ]
        },
        {
            id: "q4",
            type: "choice",
            title: "Dil Ki Baat ❤️",
            question: "Tarun ki aisi konsi baat ya aadat hai jo tumhe sabse zyada cute ya pyaari lagti hai?",
            options: [
                { text: "Jiss tarah meri choti choti baaton ka khayal rakhta hai 🥰", icon: "💖" },
                { text: "Jab bin baat ke mujhe hasane ki koshish karta hai 😂", icon: "🪄" },
                { text: "Uski protective aur caring vibe 🤗", icon: "🛡️" },
                { text: "Jab meri har zid ko chupchap sehta hai 🙈", icon: "🎀" }
            ],
            allowCustom: true,
            customPlaceholder: "Koi aur aadat jo sirf tumhe pata hai..."
        },
        {
            id: "q5",
            type: "runaway", // The playful runaway button question!
            title: "The Ultimate Question 💍",
            question: "Will you always be Tarun's favorite person, best friend & partner in crime forever and ever? 🥺❤️",
            yesText: "Haan, Always & Forever! ❤️",
            noText: "Nahi, sochna padega 😜"
        },
        {
            id: "q6",
            type: "letter",
            title: "A Letter from Shakshi's Heart 💌",
            question: "Ek secret dil ki baat ya pyaara sa message jo tum Tarun se kehna chahti ho...",
            placeholder: "Dearest Tarun, dil khol kar likho jo bhi mehsoos hota hai..."
        }
    ]
};
