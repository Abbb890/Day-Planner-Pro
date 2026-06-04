import { Router } from "express";
import { GeneratePlansBody } from "@workspace/api-zod";

const router = Router();

type Plan = {
  id: string;
  title: string;
  description: string;
  vibe: string;
  activities: string[];
  estimatedCost: number;
};

function generatePlans(mood: string, weather: string, budget: number): Plan[] {
  const m = mood.toLowerCase();
  const w = weather.toLowerCase();
  const isLow = budget <= 30;
  const isMid = budget > 30 && budget <= 100;

  const matrix: Record<string, Record<string, Plan[]>> = {
    happy: {
      sunny: [
        {
          id: "happy-sunny-1",
          title: "Park Picnic & Frisbee",
          description: "Head to the nearest park with snacks and enjoy the sunshine with a relaxed outdoor afternoon.",
          vibe: "Energetic & Breezy",
          activities: ["Pack a picnic lunch", "Play frisbee or catch", "Read under a tree", "Watch the sunset"],
          estimatedCost: isLow ? 12 : isMid ? 25 : 40,
        },
        {
          id: "happy-sunny-2",
          title: "Explore a New Neighborhood",
          description: "Wander through an unfamiliar part of town, pop into local shops and grab a coffee.",
          vibe: "Curious & Adventurous",
          activities: ["Walk a new route", "Stop at a local café", "Browse independent shops", "Try street food"],
          estimatedCost: isLow ? 15 : isMid ? 35 : 60,
        },
        {
          id: "happy-sunny-3",
          title: "Outdoor Market Day",
          description: "Spend the morning at a farmers market picking fresh produce and handmade treats.",
          vibe: "Lively & Colorful",
          activities: ["Visit the farmers market", "Sample local foods", "Buy fresh flowers", "Cook a market-fresh meal"],
          estimatedCost: isLow ? 20 : isMid ? 45 : 80,
        },
      ],
      rainy: [
        {
          id: "happy-rainy-1",
          title: "Cozy Café Hop",
          description: "Drift from one cozy café to the next, sipping hot drinks and soaking in the rainy atmosphere.",
          vibe: "Warm & Nostalgic",
          activities: ["Find 2–3 indie cafés", "Order seasonal drinks", "Journal or sketch", "Read a book"],
          estimatedCost: isLow ? 14 : isMid ? 28 : 50,
        },
        {
          id: "happy-rainy-2",
          title: "Bake & Watch Movies",
          description: "Bake something delicious at home and pair it with a movie marathon.",
          vibe: "Snug & Playful",
          activities: ["Pick a recipe", "Bake cookies or bread", "Set up a cozy movie den", "Watch 2–3 films"],
          estimatedCost: isLow ? 10 : isMid ? 20 : 35,
        },
        {
          id: "happy-rainy-3",
          title: "Museum Afternoon",
          description: "Take your time exploring a local museum or art gallery without the weekend crowds.",
          vibe: "Thoughtful & Inspired",
          activities: ["Choose a museum", "Audio guide tour", "Sketch favorite exhibits", "Grab lunch in the café"],
          estimatedCost: isLow ? 18 : isMid ? 30 : 55,
        },
      ],
      cloudy: [
        {
          id: "happy-cloudy-1",
          title: "Bike Ride & Brunch",
          description: "A leisurely bike ride through scenic paths followed by a relaxed brunch.",
          vibe: "Fresh & Laid-back",
          activities: ["Rent or ride bikes", "Take a scenic route", "Stop for brunch", "Explore a waterfront"],
          estimatedCost: isLow ? 18 : isMid ? 40 : 70,
        },
        {
          id: "happy-cloudy-2",
          title: "Board Game Café",
          description: "Challenge friends to classic and quirky board games at a local games café.",
          vibe: "Fun & Competitive",
          activities: ["Choose a board game café", "Play 3–4 games", "Order snacks and drinks", "Take photos"],
          estimatedCost: isLow ? 16 : isMid ? 30 : 50,
        },
        {
          id: "happy-cloudy-3",
          title: "DIY Art Session",
          description: "Set up a creative art session at home with canvases, paints, and good music.",
          vibe: "Expressive & Joyful",
          activities: ["Gather art supplies", "Pick a theme or reference", "Paint freely", "Frame the best piece"],
          estimatedCost: isLow ? 12 : isMid ? 22 : 40,
        },
      ],
    },
    relaxed: {
      sunny: [
        {
          id: "relaxed-sunny-1",
          title: "Sunrise Walk & Slow Morning",
          description: "Start the day gently with a sunrise stroll and a slow, intentional breakfast.",
          vibe: "Peaceful & Grounded",
          activities: ["Wake up for sunrise", "Walk a quiet path", "Make a slow breakfast", "Meditate or stretch"],
          estimatedCost: isLow ? 8 : isMid ? 18 : 30,
        },
        {
          id: "relaxed-sunny-2",
          title: "Hammock Day",
          description: "Find a shady spot outdoors, hang a hammock (or bring a blanket), and just be.",
          vibe: "Dreamy & Still",
          activities: ["Find a park or garden", "Set up a hammock", "Read or nap", "Watch clouds pass"],
          estimatedCost: isLow ? 5 : isMid ? 15 : 25,
        },
        {
          id: "relaxed-sunny-3",
          title: "Botanical Garden Visit",
          description: "Wander through a botanical garden at your own unhurried pace.",
          vibe: "Serene & Restorative",
          activities: ["Visit a botanical garden", "Take photos of plants", "Sit by a pond", "Enjoy a light snack"],
          estimatedCost: isLow ? 12 : isMid ? 22 : 40,
        },
      ],
      rainy: [
        {
          id: "relaxed-rainy-1",
          title: "Spa Day at Home",
          description: "Create a luxurious home spa experience with face masks, bath salts, and calm music.",
          vibe: "Indulgent & Restorative",
          activities: ["Prep bath with oils/salts", "Face mask & skincare", "Play ambient music", "Brew herbal tea"],
          estimatedCost: isLow ? 10 : isMid ? 25 : 50,
        },
        {
          id: "relaxed-rainy-2",
          title: "Deep Dive into a Book",
          description: "A full day dedicated to getting lost in a great book, guilt-free.",
          vibe: "Quiet & Immersive",
          activities: ["Pick a long novel", "Make a warm drink", "Read by the window", "Nap if needed"],
          estimatedCost: isLow ? 5 : isMid ? 15 : 25,
        },
        {
          id: "relaxed-rainy-3",
          title: "Mindful Cooking Day",
          description: "Spend the day cooking a complex, rewarding recipe from scratch.",
          vibe: "Focused & Nourishing",
          activities: ["Pick an ambitious recipe", "Shop for ingredients", "Cook slowly & mindfully", "Enjoy with a glass of wine"],
          estimatedCost: isLow ? 18 : isMid ? 35 : 65,
        },
      ],
      cloudy: [
        {
          id: "relaxed-cloudy-1",
          title: "Journaling & Tea Morning",
          description: "A slow, reflective morning with journaling prompts and your favourite tea.",
          vibe: "Introspective & Soft",
          activities: ["Brew favourite tea", "Free-write for 30 min", "Listen to lo-fi music", "Light a candle"],
          estimatedCost: isLow ? 5 : isMid ? 10 : 20,
        },
        {
          id: "relaxed-cloudy-2",
          title: "Yoga & Nature Walk",
          description: "Begin with a gentle yoga session, then take a quiet walk in nature.",
          vibe: "Balanced & Calm",
          activities: ["20 min yoga session", "Short nature walk", "Mindful breathing", "Cook a light meal"],
          estimatedCost: isLow ? 8 : isMid ? 18 : 30,
        },
        {
          id: "relaxed-cloudy-3",
          title: "Podcast & Craft Day",
          description: "Listen to fascinating podcasts while working on a hands-on craft project.",
          vibe: "Cozy & Productive",
          activities: ["Queue up 3–4 podcasts", "Knit, draw, or assemble something", "Sip herbal tea", "Share your creation"],
          estimatedCost: isLow ? 10 : isMid ? 20 : 35,
        },
      ],
    },
    adventurous: {
      sunny: [
        {
          id: "adventurous-sunny-1",
          title: "Hiking & Summit Picnic",
          description: "Tackle a challenging local trail and reward yourself with a summit meal.",
          vibe: "Bold & Triumphant",
          activities: ["Choose a trail with elevation", "Pack lunch and water", "Hike to the top", "Take panoramic photos"],
          estimatedCost: isLow ? 12 : isMid ? 25 : 45,
        },
        {
          id: "adventurous-sunny-2",
          title: "Urban Scavenger Hunt",
          description: "Create a city-wide scavenger hunt with landmarks, food stops, and photo challenges.",
          vibe: "Playful & Competitive",
          activities: ["Plan 10 clues/locations", "Race to complete them", "Try a food challenge", "Crown a winner"],
          estimatedCost: isLow ? 15 : isMid ? 35 : 70,
        },
        {
          id: "adventurous-sunny-3",
          title: "Day Trip to Somewhere New",
          description: "Jump in a car or on a train and spend the day in a town you've never visited.",
          vibe: "Spontaneous & Free",
          activities: ["Pick a destination 1–2 hrs away", "Explore without a plan", "Find a local restaurant", "Bring back a souvenir"],
          estimatedCost: isLow ? 20 : isMid ? 50 : 100,
        },
      ],
      rainy: [
        {
          id: "adventurous-rainy-1",
          title: "Escape Room Challenge",
          description: "Book the hardest escape room in town and see if you can beat it.",
          vibe: "Thrilling & Tense",
          activities: ["Book an escape room", "Team strategy session", "Complete the challenge", "Debrief over drinks"],
          estimatedCost: isLow ? 25 : isMid ? 45 : 80,
        },
        {
          id: "adventurous-rainy-2",
          title: "Indoor Climbing Gym",
          description: "Push your limits at an indoor climbing gym, perfect for a rainy day of activity.",
          vibe: "Physical & Focused",
          activities: ["Book a session", "Warm up on easy routes", "Tackle harder climbs", "Cool down & stretch"],
          estimatedCost: isLow ? 20 : isMid ? 35 : 55,
        },
        {
          id: "adventurous-rainy-3",
          title: "Learn Something Wild",
          description: "Sign up for a one-day workshop in something you've never tried — pottery, coding, knife skills.",
          vibe: "Curious & Daring",
          activities: ["Find a local workshop", "Show up with beginner's mind", "Make something real", "Tell everyone about it"],
          estimatedCost: isLow ? 25 : isMid ? 60 : 120,
        },
      ],
      cloudy: [
        {
          id: "adventurous-cloudy-1",
          title: "Spontaneous Road Trip",
          description: "Pick a direction, drive until something interesting appears, and see where the day takes you.",
          vibe: "Wild & Unscripted",
          activities: ["Fill the tank", "Pick a direction", "Stop wherever looks good", "No GPS allowed"],
          estimatedCost: isLow ? 20 : isMid ? 50 : 90,
        },
        {
          id: "adventurous-cloudy-2",
          title: "Try an Extreme Sport",
          description: "Book a taster session in skydiving, bungee, surfing, or go-karting.",
          vibe: "Adrenaline & Electric",
          activities: ["Book an activity", "Safety briefing", "Do the thing!", "Celebrate after"],
          estimatedCost: isLow ? 30 : isMid ? 75 : 150,
        },
        {
          id: "adventurous-cloudy-3",
          title: "Street Photography Walk",
          description: "Grab a camera and capture the city's mood under moody cloudy skies.",
          vibe: "Artistic & Observant",
          activities: ["Grab a camera or phone", "Walk for 2–3 hrs", "Focus on light and shadows", "Edit and share 5 best shots"],
          estimatedCost: isLow ? 8 : isMid ? 15 : 25,
        },
      ],
    },
    tired: {
      sunny: [
        {
          id: "tired-sunny-1",
          title: "Lazy Sunny Balcony Day",
          description: "Do absolutely nothing strenuous. Sun, chair, drink, and zero obligations.",
          vibe: "Recovery Mode",
          activities: ["Set up a comfy chair outside", "Brew iced coffee or lemonade", "Read lightly or doze", "Order takeout"],
          estimatedCost: isLow ? 8 : isMid ? 20 : 35,
        },
        {
          id: "tired-sunny-2",
          title: "Nature Nap Day",
          description: "Drive to a quiet natural spot and let yourself fully rest and recharge.",
          vibe: "Restorative & Gentle",
          activities: ["Drive to a quiet park", "Set up a blanket", "Nap in the sun", "Gentle stroll after"],
          estimatedCost: isLow ? 6 : isMid ? 15 : 25,
        },
        {
          id: "tired-sunny-3",
          title: "Comfort Food & Old Favourites",
          description: "Cook or order your absolute favourite comfort food and re-watch a beloved show.",
          vibe: "Nostalgic & Safe",
          activities: ["Pick comfort food", "Order or cook it", "Re-watch a favourite series", "Go to bed early"],
          estimatedCost: isLow ? 12 : isMid ? 25 : 45,
        },
      ],
      rainy: [
        {
          id: "tired-rainy-1",
          title: "Blanket Fort & Streaming",
          description: "Build a ridiculous blanket fort and spend the whole day inside it watching things.",
          vibe: "Childlike & Healing",
          activities: ["Build a fort", "Stock with snacks", "Stream something easy", "Nap inside the fort"],
          estimatedCost: isLow ? 5 : isMid ? 15 : 25,
        },
        {
          id: "tired-rainy-2",
          title: "Deep Rest Day",
          description: "No screens after noon. Sleep, stretch, and let your body fully recover.",
          vibe: "Healing & Slow",
          activities: ["Sleep in as long as possible", "Light stretching", "Herbal tea & soup", "Early bedtime"],
          estimatedCost: isLow ? 5 : isMid ? 12 : 20,
        },
        {
          id: "tired-rainy-3",
          title: "Comfort Puzzle Day",
          description: "Put on a podcast or playlist and work through a satisfying jigsaw puzzle.",
          vibe: "Meditative & Low-effort",
          activities: ["Find a puzzle", "Make hot drinks", "Queue up podcasts", "Work at your own pace"],
          estimatedCost: isLow ? 8 : isMid ? 18 : 30,
        },
      ],
      cloudy: [
        {
          id: "tired-cloudy-1",
          title: "Slow Sunday Routine",
          description: "Follow a slow, intentional routine — no rushing, no plans, just moving through the day.",
          vibe: "Gentle & Unhurried",
          activities: ["Long slow breakfast", "Short walk", "Read or watch something calm", "Early dinner and rest"],
          estimatedCost: isLow ? 10 : isMid ? 22 : 40,
        },
        {
          id: "tired-cloudy-2",
          title: "Digital Detox Day",
          description: "Put the phone away and spend the day entirely offline with analog activities.",
          vibe: "Clear & Quiet",
          activities: ["Set phone to do not disturb", "Cook from a recipe book", "Take a walk without earbuds", "Write by hand"],
          estimatedCost: isLow ? 8 : isMid ? 18 : 30,
        },
        {
          id: "tired-cloudy-3",
          title: "Comfort Watch Marathon",
          description: "Pick a cozy show you've already seen and let yourself coast through the day.",
          vibe: "Familiar & Safe",
          activities: ["Pick a comfort show", "Make a big pot of tea", "Lie on the sofa", "Order your favourite takeout"],
          estimatedCost: isLow ? 10 : isMid ? 25 : 45,
        },
      ],
    },
    social: {
      sunny: [
        {
          id: "social-sunny-1",
          title: "Backyard BBQ",
          description: "Host a spontaneous BBQ with friends — good food, music, and sunshine.",
          vibe: "Warm & Celebratory",
          activities: ["Invite 4–8 friends", "Prep grilled food", "Set up outdoor games", "Playlist and good vibes"],
          estimatedCost: isLow ? 20 : isMid ? 50 : 100,
        },
        {
          id: "social-sunny-2",
          title: "Group Outdoor Sports",
          description: "Organise a casual game of football, volleyball, or tennis with friends.",
          vibe: "Active & Fun",
          activities: ["Book a court or field", "Split into teams", "Play 2–3 rounds", "Post-game drinks"],
          estimatedCost: isLow ? 10 : isMid ? 25 : 45,
        },
        {
          id: "social-sunny-3",
          title: "Rooftop Brunch",
          description: "Gather your people for a long, leisurely rooftop or terrace brunch.",
          vibe: "Golden & Convivial",
          activities: ["Find a rooftop restaurant", "Book a table", "Share plates", "Linger over coffee"],
          estimatedCost: isLow ? 25 : isMid ? 55 : 100,
        },
      ],
      rainy: [
        {
          id: "social-rainy-1",
          title: "Dinner Party",
          description: "Cook a multi-course dinner for friends — recipes, candles, the works.",
          vibe: "Intimate & Festive",
          activities: ["Pick 3-course menu", "Assign dishes to guests", "Set a proper table", "Dinner & wine"],
          estimatedCost: isLow ? 20 : isMid ? 45 : 90,
        },
        {
          id: "social-rainy-2",
          title: "Games Night",
          description: "Gather friends for an epic games night — card games, board games, trivia.",
          vibe: "Rowdy & Joyful",
          activities: ["Pick 4–5 games", "Make cocktails or mocktails", "Tournament format", "Prizes for winners"],
          estimatedCost: isLow ? 12 : isMid ? 25 : 45,
        },
        {
          id: "social-rainy-3",
          title: "Movie Night with Friends",
          description: "Pick a theme (horror, 90s classics, a director) and watch films together.",
          vibe: "Cozy & Connected",
          activities: ["Vote on theme", "Build the watchlist", "Make popcorn and snacks", "Discuss after each film"],
          estimatedCost: isLow ? 10 : isMid ? 20 : 40,
        },
      ],
      cloudy: [
        {
          id: "social-cloudy-1",
          title: "Group Hike or Walk",
          description: "Gather friends for a moderate group hike or long park walk with great conversation.",
          vibe: "Refreshing & Connected",
          activities: ["Pick a trail", "Walk and talk", "Stop for photos", "End with food"],
          estimatedCost: isLow ? 10 : isMid ? 22 : 40,
        },
        {
          id: "social-cloudy-2",
          title: "Creative Workshop",
          description: "Host or attend a group creative session — candle making, pottery, or cocktail mixing.",
          vibe: "Inspired & Playful",
          activities: ["Find a group workshop", "Learn together", "Share results", "Toast at the end"],
          estimatedCost: isLow ? 20 : isMid ? 50 : 90,
        },
        {
          id: "social-cloudy-3",
          title: "Café Crawl & Deep Talks",
          description: "Walk from one café to the next with good company and even better conversation.",
          vibe: "Thoughtful & Social",
          activities: ["Plan 3 cafés", "Order something different each stop", "Go deep on a topic", "Walk between"],
          estimatedCost: isLow ? 15 : isMid ? 30 : 55,
        },
      ],
    },
  };

  const moodKey = ["happy", "relaxed", "adventurous", "tired", "social"].find((k) =>
    m.includes(k)
  ) ?? "happy";

  const weatherKey = ["sunny", "rainy", "cloudy"].find((k) => w.includes(k)) ?? "sunny";

  const plans = matrix[moodKey]?.[weatherKey] ?? matrix["happy"]["sunny"];

  return plans.map((p) => ({ ...p, estimatedCost: Math.min(p.estimatedCost, budget) }));
}

router.post("/plans/generate", (req, res) => {
  const parsed = GeneratePlansBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: parsed.error.message });
  }
  const { mood, weather, budget } = parsed.data;
  const plans = generatePlans(mood, weather, budget);
  return res.status(200).json(plans);
});

export default router;
