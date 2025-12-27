const resources = [
  // Computer Books
  { id: 1, code: 'COMP001', category: 'Computer Books', title: "Clean Code: A Handbook of Agile Software Craftsmanship", author: "Robert C. Martin" },
  { id: 2, code: 'COMP002', category: 'Computer Books', title: "Introduction to Algorithms", author: "Thomas H. Cormen, Charles E. Leiserson, Ronald L. Rivest, and Clifford Stein" },
  { id: 3, code: 'COMP003', category: 'Computer Books', title: "The Art of Computer Programming (Volumes 1–4A)", author: "Donald Knuth" },
  { id: 4, code: 'COMP004', category: 'Computer Books', title: "The C Programming Language", author: "Brian W. Kernighan and Dennis M. Ritchie" },
  { id: 5, code: 'COMP005', category: 'Computer Books', title: "Python Crash Course: A Hands-On, Project-Based Introduction to Programming", author: "Eric Matthes" },
  { id: 6, code: 'COMP006', category: 'Computer Books', title: "Effective Java", author: "Joshua Bloch" },
  { id: 7, code: 'COMP007', category: 'Computer Books', title: "Eloquent JavaScript: A Modern Introduction to Programming", author: "Marijn Haverbeke" },
  { id: 8, code: 'COMP008', category: 'Computer Books', title: "The C++ Programming Language", author: "Bjarne Stroustrup" },
  { id: 9, code: 'COMP009', category: 'Computer Books', title: "C++ Primer", author: "Stanley B. Lippman, Josée Lajoie, and Barbara E. Moo" },
  { id: 10, code: 'COMP010', category: 'Computer Books', title: "JavaScript: The Good Parts", author: "Douglas Crockford" },
  { id: 11, code: 'COMP011', category: 'Computer Books', title: "Head First Java", author: "Kathy Sierra and Bert Bates" },
  { id: 12, code: 'COMP012', category: 'Computer Books', title: "Learn Python 3 the Hard Way", author: "Zed A. Shaw" },

  // Fiction
  { id: 101, code: 'FIC001', category: 'Fiction', title: 'Tell Me Everything', author: 'Elizabeth Strout' },
  { id: 102, code: 'FIC002', category: 'Fiction', title: 'James', author: 'Percival Everett' },
  { id: 103, code: 'FIC003', category: 'Fiction', title: 'The Land in Winter', author: 'Andrew Miller' },
  { id: 104, code: 'FIC004', category: 'Fiction', title: 'The Loneliness of Sonia and Sunny', author: 'Kiran Desai' },
  { id: 105, code: 'FIC005', category: 'Fiction', title: 'Three Days in June', author: 'Anne Tyler' },
  { id: 106, code: 'FIC006', category: 'Fiction', title: 'The Paris Express', author: 'Emma Donoghue' },
  { id: 107, code: 'FIC007', category: 'Fiction', title: 'Flesh', author: 'David Szalay' },
  { id: 108, code: 'FIC008', category: 'Fiction', title: 'Audition', author: 'Katie Kitamura' },
  { id: 109, code: 'FIC009', category: 'Fiction', title: 'The God of the Woods', author: 'Liz Moore' },
  { id: 110, code: 'FIC010', category: 'Fiction', title: 'Dream Count', author: 'Chimamanda Ngozi Adichie' },

  // Fantasy
  { id: 201, code: 'FAN001', category: 'Fantasy', title: 'The Tainted Cup', author: 'Robert Jackson Bennett' },
  { id: 202, code: 'FAN002', category: 'Fantasy', title: 'Onyx Storm', author: 'Rebecca Yarros' },
  { id: 203, code: 'FAN003', category: 'Fantasy', title: 'Wild Reverence', author: 'Rebecca Ross' },
  { id: 204, code: 'FAN004', category: 'Fantasy', title: 'Someone You Can Build A Nest In', author: 'John Wiswell' },
  { id: 205, code: 'FAN005', category: 'Fantasy', title: 'A Sorceress Comes to Call', author: 'T. Kingfisher' },
  { id: 206, code: 'FAN006', category: 'Fantasy', title: 'The Rose Bargain', author: 'Sasha Peyton Smith' },
  { id: 207, code: 'FAN007', category: 'Fantasy', title: 'Katabasis', author: 'R.F. Kuang' },
  { id: 208, code: 'FAN008', category: 'Fantasy', title: 'Bury Our Bones in the Midnight Soil', author: 'V.E. Schwab' },
  { id: 209, code: 'FAN009', category: 'Fantasy', title: "Emily Wilde’s Compendium of Lost Tales", author: 'Heather Fawcett' },
  { id: 210, code: 'FAN010', category: 'Fantasy', title: 'Mistborn (Saga)', author: 'Brandon Sanderson' },

  // Non-Fiction / Memoir
  { id: 301, code: 'NF001', category: 'Non-Fiction', title: 'Careless People: A Story of Where I Used to Work (about Facebook)', author: 'Sarah Wynn-Williams' },
  { id: 302, code: 'NF002', category: 'Non-Fiction', title: 'The Eyes of Gaza (diary extracts)', author: 'Plestia Alaqad' },
  { id: 303, code: 'NF003', category: 'Non-Fiction', title: 'D-Day: The Unheard Tapes', author: 'Geraint Jones' },
  { id: 304, code: 'NF004', category: 'Non-Fiction', title: 'The Revolutionists: The Story of the Extremists Who Hijacked the 1970s', author: 'Jason Burke' },
  { id: 305, code: 'NF005', category: 'Non-Fiction', title: 'A Marriage at Sea: A True Story of Love, Obsession, and Shipwreck', author: 'Sophie Elmhirst' },
  { id: 306, code: 'NF006', category: 'Non-Fiction', title: 'The Curious Case of Mike Lynch', author: 'Katie Prescott' },
  { id: 307, code: 'NF007', category: 'Non-Fiction', title: 'Empire of Pain', author: 'Patrick Radden Keefe' },
  { id: 308, code: 'NF008', category: 'Non-Fiction', title: 'The Story of My Experiments with Truth', author: 'Mahatma Gandhi' },
  { id: 309, code: 'NF009', category: 'Non-Fiction', title: 'Dapaan: Tales from Kashmir’s Conflict', author: 'Ipsita Chakravarty' },
  { id: 310, code: 'NF010', category: 'Non-Fiction', title: 'Finding Hildasay', author: 'Christian Lewis' },

  // Scientific
  { id: 401, code: 'SCI001', category: 'Science', title: 'Our Brains, Our Selves', author: 'Masud Husain' },
  { id: 402, code: 'SCI002', category: 'Science', title: 'Music as Medicine', author: 'Daniel Levitin' },
  { id: 403, code: 'SCI003', category: 'Science', title: 'Seven Brief Lessons on Physics (10th Anniversary Edition)', author: 'Carlo Rovelli' },
  { id: 404, code: 'SCI004', category: 'Science', title: 'The Decline and Fall of the Human Empire', author: 'Henry Gee' },
  { id: 405, code: 'SCI005', category: 'Science', title: 'Replaceable You: Adventures in Human Anatomy', author: 'Mary Roach' },
  { id: 406, code: 'SCI006', category: 'Science', title: 'The Explorer’s Gene', author: 'Alex Hutchinson' },
  { id: 407, code: 'SCI007', category: 'Science', title: 'Your Life Is Manufactured', author: 'Tim Minshall' },
  { id: 408, code: 'SCI008', category: 'Science', title: 'The Lost Girls of Autism', author: 'Gina Rippon' },
  { id: 409, code: 'SCI009', category: 'Science', title: 'Battle of the Big Bang', author: 'Niayesh Afshordi & Phil Halper' },
  { id: 410, code: 'SCI010', category: 'Science', title: 'North to the Future: An Offline Adventure Through the Changing Wilds of Alaska', author: 'Ben Weissenbach' }
];

export default resources;
