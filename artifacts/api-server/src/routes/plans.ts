import { Router } from "express";
import { GeneratePlansBody } from "@workspace/api-zod";

const router = Router();

type Plan = {
  id: string;
  title: string;
  description: string;
  vibe: string;
  activities: string[];
  estimatedCost: string;
};

type BudgetTier = "low" | "medium" | "high";

const COST: Record<BudgetTier, Record<string, string>> = {
  low: {
    picnic: "$5–$15",
    cafe: "$10–$20",
    home: "$0–$10",
    walk: "$0–$5",
    museum: "$10–$20",
    market: "$10–$20",
    games: "$10–$18",
    sport: "$0–$12",
    dining: "$15–$20",
    workshop: "$20–$25",
    trip: "$15–$20",
    climbing: "$18–$22",
    escape: "$20–$25",
  },
  medium: {
    picnic: "$20–$35",
    cafe: "$25–$40",
    home: "$15–$25",
    walk: "$10–$20",
    museum: "$25–$40",
    market: "$30–$50",
    games: "$25–$35",
    sport: "$20–$35",
    dining: "$40–$60",
    workshop: "$45–$70",
    trip: "$40–$60",
    climbing: "$30–$45",
    escape: "$40–$55",
  },
  high: {
    picnic: "$50–$80",
    cafe: "$50–$70",
    home: "$30–$50",
    walk: "$20–$35",
    museum: "$50–$80",
    market: "$70–$100",
    games: "$45–$65",
    sport: "$50–$80",
    dining: "$80–$150",
    workshop: "$80–$130",
    trip: "$80–$120",
    climbing: "$50–$80",
    escape: "$70–$100",
  },
};

function buildMatrix(tier: BudgetTier): Record<string, Record<string, Plan[]>> {
  const c = COST[tier];
  return {
    happy: {
      sunny: [
        { id: "happy-sunny-1", title: "Park Picnic & Frisbee", description: "Head to the nearest park with snacks and enjoy the sunshine with a relaxed outdoor afternoon.", vibe: "Energetic", activities: ["Pack a picnic lunch", "Play frisbee or catch", "Read under a tree", "Watch the sunset"], estimatedCost: c.picnic },
        { id: "happy-sunny-2", title: "Explore a New Neighbourhood", description: "Wander through an unfamiliar part of town, pop into local shops and grab a coffee.", vibe: "Curious", activities: ["Walk a new route", "Stop at a local café", "Browse independent shops", "Try street food"], estimatedCost: c.cafe },
        { id: "happy-sunny-3", title: "Outdoor Market Day", description: "Spend the morning at a farmers market picking fresh produce and handmade treats.", vibe: "Lively", activities: ["Visit the farmers market", "Sample local foods", "Buy fresh flowers", "Cook a market-fresh meal"], estimatedCost: c.market },
      ],
      rainy: [
        { id: "happy-rainy-1", title: "Cosy Café Hop", description: "Drift from one cosy café to the next, sipping hot drinks and soaking in the rainy atmosphere.", vibe: "Nostalgic", activities: ["Find 2–3 indie cafés", "Order seasonal drinks", "Journal or sketch", "Read a book"], estimatedCost: c.cafe },
        { id: "happy-rainy-2", title: "Bake & Watch Movies", description: "Bake something delicious at home and pair it with a movie marathon.", vibe: "Snug", activities: ["Pick a recipe", "Bake cookies or bread", "Set up a cosy movie den", "Watch 2–3 films"], estimatedCost: c.home },
        { id: "happy-rainy-3", title: "Museum Afternoon", description: "Take your time exploring a local museum or art gallery without the weekend crowds.", vibe: "Inspired", activities: ["Choose a museum", "Audio guide tour", "Sketch favourite exhibits", "Grab lunch in the café"], estimatedCost: c.museum },
      ],
      cloudy: [
        { id: "happy-cloudy-1", title: "Bike Ride & Brunch", description: "A leisurely bike ride through scenic paths followed by a relaxed brunch.", vibe: "Fresh", activities: ["Rent or ride bikes", "Take a scenic route", "Stop for brunch", "Explore a waterfront"], estimatedCost: c.sport },
        { id: "happy-cloudy-2", title: "Board Game Café", description: "Challenge friends to classic and quirky board games at a local games café.", vibe: "Competitive", activities: ["Choose a board game café", "Play 3–4 games", "Order snacks and drinks", "Take photos"], estimatedCost: c.games },
        { id: "happy-cloudy-3", title: "DIY Art Session", description: "Set up a creative art session at home with canvases, paints, and good music.", vibe: "Expressive", activities: ["Gather art supplies", "Pick a theme or reference", "Paint freely", "Frame the best piece"], estimatedCost: c.home },
      ],
    },
    relaxed: {
      sunny: [
        { id: "relaxed-sunny-1", title: "Sunrise Walk & Slow Morning", description: "Start the day gently with a sunrise stroll and a slow, intentional breakfast.", vibe: "Peaceful", activities: ["Wake up for sunrise", "Walk a quiet path", "Make a slow breakfast", "Meditate or stretch"], estimatedCost: c.walk },
        { id: "relaxed-sunny-2", title: "Hammock Day", description: "Find a shady spot outdoors, hang a hammock (or bring a blanket), and just be.", vibe: "Dreamy", activities: ["Find a park or garden", "Set up a hammock", "Read or nap", "Watch clouds pass"], estimatedCost: c.walk },
        { id: "relaxed-sunny-3", title: "Botanical Garden Visit", description: "Wander through a botanical garden at your own unhurried pace.", vibe: "Serene", activities: ["Visit a botanical garden", "Take photos of plants", "Sit by a pond", "Enjoy a light snack"], estimatedCost: c.museum },
      ],
      rainy: [
        { id: "relaxed-rainy-1", title: "Spa Day at Home", description: "Create a luxurious home spa experience with face masks, bath salts, and calm music.", vibe: "Indulgent", activities: ["Prep bath with oils and salts", "Face mask and skincare", "Play ambient music", "Brew herbal tea"], estimatedCost: c.home },
        { id: "relaxed-rainy-2", title: "Deep Dive into a Book", description: "A full day dedicated to getting lost in a great book, guilt-free.", vibe: "Immersive", activities: ["Pick a long novel", "Make a warm drink", "Read by the window", "Nap if needed"], estimatedCost: c.walk },
        { id: "relaxed-rainy-3", title: "Mindful Cooking Day", description: "Spend the day cooking a complex, rewarding recipe from scratch.", vibe: "Nourishing", activities: ["Pick an ambitious recipe", "Shop for ingredients", "Cook slowly and mindfully", "Enjoy with a glass of wine"], estimatedCost: c.dining },
      ],
      cloudy: [
        { id: "relaxed-cloudy-1", title: "Journaling & Tea Morning", description: "A slow, reflective morning with journaling prompts and your favourite tea.", vibe: "Introspective", activities: ["Brew favourite tea", "Free-write for 30 min", "Listen to lo-fi music", "Light a candle"], estimatedCost: c.walk },
        { id: "relaxed-cloudy-2", title: "Yoga & Nature Walk", description: "Begin with a gentle yoga session, then take a quiet walk in nature.", vibe: "Balanced", activities: ["20 min yoga session", "Short nature walk", "Mindful breathing", "Cook a light meal"], estimatedCost: c.walk },
        { id: "relaxed-cloudy-3", title: "Podcast & Craft Day", description: "Listen to fascinating podcasts while working on a hands-on craft project.", vibe: "Cosy", activities: ["Queue up 3–4 podcasts", "Knit, draw, or assemble something", "Sip herbal tea", "Share your creation"], estimatedCost: c.home },
      ],
    },
    adventurous: {
      sunny: [
        { id: "adventurous-sunny-1", title: "Hiking & Summit Picnic", description: "Tackle a challenging local trail and reward yourself with a summit meal.", vibe: "Bold", activities: ["Choose a trail with elevation", "Pack lunch and water", "Hike to the top", "Take panoramic photos"], estimatedCost: c.picnic },
        { id: "adventurous-sunny-2", title: "Urban Scavenger Hunt", description: "Create a city-wide scavenger hunt with landmarks, food stops, and photo challenges.", vibe: "Playful", activities: ["Plan 10 clues and locations", "Race to complete them", "Try a food challenge", "Crown a winner"], estimatedCost: c.cafe },
        { id: "adventurous-sunny-3", title: "Day Trip Somewhere New", description: "Jump in a car or on a train and spend the day in a town you've never visited.", vibe: "Spontaneous", activities: ["Pick a destination 1–2 hrs away", "Explore without a plan", "Find a local restaurant", "Bring back a souvenir"], estimatedCost: c.trip },
      ],
      rainy: [
        { id: "adventurous-rainy-1", title: "Escape Room Challenge", description: "Book the hardest escape room in town and see if you can beat it.", vibe: "Thrilling", activities: ["Book an escape room", "Team strategy session", "Complete the challenge", "Debrief over drinks"], estimatedCost: c.escape },
        { id: "adventurous-rainy-2", title: "Indoor Climbing Gym", description: "Push your limits at an indoor climbing gym, perfect for a rainy day of activity.", vibe: "Physical", activities: ["Book a session", "Warm up on easy routes", "Tackle harder climbs", "Cool down and stretch"], estimatedCost: c.climbing },
        { id: "adventurous-rainy-3", title: "Learn Something Wild", description: "Sign up for a one-day workshop in something you've never tried — pottery, knife skills, improv.", vibe: "Daring", activities: ["Find a local workshop", "Show up with beginner's mind", "Make something real", "Tell everyone about it"], estimatedCost: c.workshop },
      ],
      cloudy: [
        { id: "adventurous-cloudy-1", title: "Spontaneous Road Trip", description: "Pick a direction, drive until something interesting appears, and see where the day takes you.", vibe: "Wild", activities: ["Fill the tank", "Pick a direction", "Stop wherever looks good", "No GPS allowed"], estimatedCost: c.trip },
        { id: "adventurous-cloudy-2", title: "Taster Extreme Sport", description: "Book a taster session in skydiving, bungee, surfing, or go-karting.", vibe: "Adrenaline", activities: ["Book an activity", "Safety briefing", "Do the thing", "Celebrate after"], estimatedCost: c.workshop },
        { id: "adventurous-cloudy-3", title: "Street Photography Walk", description: "Grab a camera and capture the city's mood under moody cloudy skies.", vibe: "Artistic", activities: ["Grab a camera or phone", "Walk for 2–3 hrs", "Focus on light and shadows", "Edit and share 5 best shots"], estimatedCost: c.walk },
      ],
    },
    tired: {
      sunny: [
        { id: "tired-sunny-1", title: "Lazy Sunny Balcony Day", description: "Do absolutely nothing strenuous. Sun, chair, drink, and zero obligations.", vibe: "Recovery", activities: ["Set up a comfy chair outside", "Brew iced coffee or lemonade", "Read lightly or doze", "Order takeout"], estimatedCost: c.home },
        { id: "tired-sunny-2", title: "Nature Nap Day", description: "Drive to a quiet natural spot and let yourself fully rest and recharge.", vibe: "Restorative", activities: ["Drive to a quiet park", "Set up a blanket", "Nap in the sun", "Gentle stroll after"], estimatedCost: c.walk },
        { id: "tired-sunny-3", title: "Comfort Food & Old Favourites", description: "Cook or order your absolute favourite comfort food and re-watch a beloved show.", vibe: "Nostalgic", activities: ["Pick comfort food", "Order or cook it", "Re-watch a favourite series", "Go to bed early"], estimatedCost: c.home },
      ],
      rainy: [
        { id: "tired-rainy-1", title: "Blanket Fort & Streaming", description: "Build a ridiculous blanket fort and spend the whole day inside it watching things.", vibe: "Childlike", activities: ["Build a fort", "Stock with snacks", "Stream something easy", "Nap inside the fort"], estimatedCost: c.home },
        { id: "tired-rainy-2", title: "Deep Rest Day", description: "No screens after noon. Sleep, stretch, and let your body fully recover.", vibe: "Healing", activities: ["Sleep in as long as possible", "Light stretching", "Herbal tea and soup", "Early bedtime"], estimatedCost: c.walk },
        { id: "tired-rainy-3", title: "Comfort Puzzle Day", description: "Put on a podcast or playlist and work through a satisfying jigsaw puzzle.", vibe: "Meditative", activities: ["Find a puzzle", "Make hot drinks", "Queue up podcasts", "Work at your own pace"], estimatedCost: c.home },
      ],
      cloudy: [
        { id: "tired-cloudy-1", title: "Slow Sunday Routine", description: "Follow a slow, intentional routine — no rushing, no plans, just moving through the day.", vibe: "Gentle", activities: ["Long slow breakfast", "Short walk", "Read or watch something calm", "Early dinner and rest"], estimatedCost: c.home },
        { id: "tired-cloudy-2", title: "Digital Detox Day", description: "Put the phone away and spend the day entirely offline with analog activities.", vibe: "Clear", activities: ["Set phone to do not disturb", "Cook from a recipe book", "Take a walk without earbuds", "Write by hand"], estimatedCost: c.home },
        { id: "tired-cloudy-3", title: "Comfort Watch Marathon", description: "Pick a cosy show you've already seen and let yourself coast through the day.", vibe: "Safe", activities: ["Pick a comfort show", "Make a big pot of tea", "Lie on the sofa", "Order your favourite takeout"], estimatedCost: c.home },
      ],
    },
    social: {
      sunny: [
        { id: "social-sunny-1", title: "Backyard BBQ", description: "Host a spontaneous BBQ with friends — good food, music, and sunshine.", vibe: "Celebratory", activities: ["Invite 4–8 friends", "Prep grilled food", "Set up outdoor games", "Playlist and good vibes"], estimatedCost: c.dining },
        { id: "social-sunny-2", title: "Group Outdoor Sports", description: "Organise a casual game of football, volleyball, or tennis with friends.", vibe: "Active", activities: ["Book a court or field", "Split into teams", "Play 2–3 rounds", "Post-game drinks"], estimatedCost: c.sport },
        { id: "social-sunny-3", title: "Rooftop Brunch", description: "Gather your people for a long, leisurely rooftop or terrace brunch.", vibe: "Golden", activities: ["Find a rooftop restaurant", "Book a table", "Share plates", "Linger over coffee"], estimatedCost: c.dining },
      ],
      rainy: [
        { id: "social-rainy-1", title: "Dinner Party", description: "Cook a multi-course dinner for friends — recipes, candles, the works.", vibe: "Intimate", activities: ["Pick 3-course menu", "Assign dishes to guests", "Set a proper table", "Dinner and wine"], estimatedCost: c.dining },
        { id: "social-rainy-2", title: "Games Night", description: "Gather friends for an epic games night — card games, board games, trivia.", vibe: "Rowdy", activities: ["Pick 4–5 games", "Make cocktails or mocktails", "Tournament format", "Prizes for winners"], estimatedCost: c.games },
        { id: "social-rainy-3", title: "Movie Night with Friends", description: "Pick a theme (horror, 90s classics, a director) and watch films together.", vibe: "Connected", activities: ["Vote on theme", "Build the watchlist", "Make popcorn and snacks", "Discuss after each film"], estimatedCost: c.home },
      ],
      cloudy: [
        { id: "social-cloudy-1", title: "Group Hike or Walk", description: "Gather friends for a moderate group hike or long park walk with great conversation.", vibe: "Refreshing", activities: ["Pick a trail", "Walk and talk", "Stop for photos", "End with food"], estimatedCost: c.walk },
        { id: "social-cloudy-2", title: "Creative Workshop", description: "Host or attend a group creative session — candle making, pottery, or cocktail mixing.", vibe: "Inspired", activities: ["Find a group workshop", "Learn together", "Share results", "Toast at the end"], estimatedCost: c.workshop },
        { id: "social-cloudy-3", title: "Café Crawl & Deep Talks", description: "Walk from one café to the next with good company and even better conversation.", vibe: "Thoughtful", activities: ["Plan 3 cafés", "Order something different each stop", "Go deep on a topic", "Walk between"], estimatedCost: c.cafe },
      ],
    },
  };
}

function generatePlans(mood: string, weather: string, budget: string): Plan[] {
  const tier: BudgetTier = ["low", "medium", "high"].includes(budget) ? (budget as BudgetTier) : "medium";
  const matrix = buildMatrix(tier);

  const moodKey = ["happy", "relaxed", "adventurous", "tired", "social"].find((k) =>
    mood.toLowerCase().includes(k)
  ) ?? "happy";

  const weatherKey = ["sunny", "rainy", "cloudy"].find((k) =>
    weather.toLowerCase().includes(k)
  ) ?? "sunny";

  return matrix[moodKey]?.[weatherKey] ?? matrix["happy"]["sunny"];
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
