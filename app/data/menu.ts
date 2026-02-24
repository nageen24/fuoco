export interface MenuItem {
  name: string;
  description: string;
  price: string;
  tag?: string;
}

export interface MenuSection {
  id: string;
  title: string;
  hours: string;
  items: MenuItem[];
}

export const menuSections: MenuSection[] = [
  {
    id: "antipasti",
    title: "Antipasti",
    hours: "Daily 12:00 PM – 3:00 PM",
    items: [
      { name: "Bruschetta", description: "Fresh mozzarella made to order, housemade sourdough, marinated cherry tomatoes, balsamic reduction", price: "890", tag: "New" },
      { name: "Beef Tartare & Potato Tartlet", description: "Hand-cut Angus with Dijon and fermented garlic aioli, potatoes spiralized and fried until crisp", price: "1490", tag: "Chef's Choice" },
      { name: "Tuna Carpaccio", description: "Sushi grade tuna, truffle cream, citrus vinaigrette, sorrel, nasturtium", price: "1350" },
      { name: "Figs & Prosciutto", description: "Black mission figs, goose prosciutto, balsamic, burrata, carta di musica", price: "1250", tag: "Seasonal" },
      { name: "Whipped Ricotta", description: "House-made whipped ricotta with black truffle, wild honey, and housemade sourdough", price: "990", tag: "Vegan" },
      { name: "Osietra Caviar", description: "Finest Osietra caviar with traditional condiments and housemade blinis", price: "3500", tag: "Premium" },
    ],
  },
  {
    id: "pasta",
    title: "Pasta",
    hours: "Handmade Daily",
    items: [
      { name: "Pesto Trofie", description: "Semolina trofie, stracciatella, sorrel, micro basil — Ligurian tradition", price: "1190", tag: "Vegan" },
      { name: "Spaghetti al Pomodoro", description: "House-made spaghetti with Tipo 00 flour, slow-cooked San Marzano sauce, basil", price: "990" },
      { name: "Tagliatelle al Ragù", description: "Long-drawn egg tagliatelle, 8-hour braised beef and veal ragù, aged Parmigiano Reggiano", price: "1390", tag: "Chef's Choice" },
      { name: "Risotto al Tartufo", description: "Carnaroli risotto, black truffle, aged Parmigiano, truffle oil, chive", price: "1590", tag: "Premium" },
      { name: "Mushroom Penne", description: "Penne pasta in a mushroom and white wine sauce, fresh thyme, rocket", price: "1090", tag: "Vegan" },
      { name: "Spaghetti Carbonara", description: "Spaghetti with streaky bacon, sautéed mushrooms and Grana Padano in creamy cheese sauce", price: "1290" },
    ],
  },
  {
    id: "secondi",
    title: "Secondi",
    hours: "Served Daily from 7:00 PM till Close",
    items: [
      { name: "Seared Salmon", description: "Atlantic salmon, olive tapenade, pommes purée, beurre blanc — finished tableside", price: "2890", tag: "Seasonal" },
      { name: "Aged Duck Breast", description: "Dry-aged duck breast, potato mille-feuille, orange and cherry reduction, micro herbs", price: "2690", tag: "Chef's Choice" },
      { name: "Bistecca alla Fiorentina", description: "28-day dry-aged T-bone, Sicilian sea salt, rosemary, grilled lemon, roasted bone marrow", price: "4500", tag: "Premium" },
      { name: "Branzino al Cartoccio", description: "Whole sea bass baked en papillote with capers, olives, cherry tomatoes, herbs", price: "2990", tag: "Seasonal" },
      { name: "Chicken Supreme", description: "Crispy-skin chicken breast, truffle butter, roasted garlic jus, seasonal vegetables", price: "2290" },
      { name: "Beef Lasagne", description: "Rich beef ragù and creamy béchamel sauce layered between pasta sheets", price: "1890" },
    ],
  },
  {
    id: "dolci",
    title: "Dolci",
    hours: "Served Daily",
    items: [
      { name: "Panna Cotta", description: "Seasonal fruit — bright, balanced and indulgent. Our signature dessert", price: "690", tag: "Signature" },
      { name: "Tiramisù", description: "Classic tiramisù with Savoiardi, mascarpone cream, espresso, fine cocoa dusting", price: "750" },
      { name: "Cannolo Siciliano", description: "Crisp fried shell, ricotta cream, candied orange peel, pistachio, dark chocolate", price: "690" },
      { name: "Affogato al Caffè", description: "House-made vanilla gelato drowned in double espresso", price: "490" },
    ],
  },
];
