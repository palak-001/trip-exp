import { Session } from '@/types/expense';

export const DEMO_SESSION: Session = {
  id: 'demo-goa-trip',
  name: 'Goa Trip 🏖️',
  code: 'GOA2K5',
  createdAt: new Date().toISOString(),
  people: [
    { id: 'p1', name: 'Rahul' },
    { id: 'p2', name: 'Priya' },
    { id: 'p3', name: 'Amit' },
    { id: 'p4', name: 'Neha' },
    { id: 'p5', name: 'Karan' },
  ],
  expenses: [
    {
      id: 'e1', description: 'Flight Tickets', amount: 25000, category: '✈️ Travel',
      note: 'Round trip for everyone', date: '2025-03-15',
      payers: [{ personId: 'p1', amount: 25000 }],
      splits: [
        { personId: 'p1', amount: 5000 }, { personId: 'p2', amount: 5000 },
        { personId: 'p3', amount: 5000 }, { personId: 'p4', amount: 5000 },
        { personId: 'p5', amount: 5000 },
      ],
      splitType: 'equal',
    },
    {
      id: 'e2', description: 'Beach Shack Dinner', amount: 4500, category: '🍽️ Food',
      note: 'Seafood platter + drinks', date: '2025-03-16',
      payers: [{ personId: 'p2', amount: 4500 }],
      splits: [
        { personId: 'p1', amount: 900 }, { personId: 'p2', amount: 900 },
        { personId: 'p3', amount: 900 }, { personId: 'p4', amount: 900 },
        { personId: 'p5', amount: 900 },
      ],
      splitType: 'equal',
    },
    {
      id: 'e3', description: 'Scooter Rental (2 days)', amount: 1800, category: '🛵 Transport',
      note: '3 scooters', date: '2025-03-16',
      payers: [{ personId: 'p3', amount: 1800 }],
      splits: [
        { personId: 'p1', amount: 360 }, { personId: 'p2', amount: 360 },
        { personId: 'p3', amount: 360 }, { personId: 'p4', amount: 360 },
        { personId: 'p5', amount: 360 },
      ],
      splitType: 'equal',
    },
    {
      id: 'e4', description: 'Hostel (3 nights)', amount: 9000, category: '🏨 Stay',
      note: 'Beachside hostel dorm', date: '2025-03-15',
      payers: [{ personId: 'p4', amount: 5000 }, { personId: 'p5', amount: 4000 }],
      splits: [
        { personId: 'p1', amount: 1800 }, { personId: 'p2', amount: 1800 },
        { personId: 'p3', amount: 1800 }, { personId: 'p4', amount: 1800 },
        { personId: 'p5', amount: 1800 },
      ],
      splitType: 'equal',
    },
    {
      id: 'e5', description: 'Nightclub Entry + Drinks', amount: 6000, category: '🍻 Drinks',
      note: 'Tito\'s Lane night', date: '2025-03-17',
      payers: [{ personId: 'p5', amount: 6000 }],
      splits: [
        { personId: 'p1', amount: 1200 }, { personId: 'p2', amount: 1200 },
        { personId: 'p3', amount: 1200 }, { personId: 'p4', amount: 1200 },
        { personId: 'p5', amount: 1200 },
      ],
      splitType: 'equal',
    },
    {
      id: 'e6', description: 'Water Sports', amount: 5000, category: '🏄 Activities',
      note: 'Parasailing + Jet Ski', date: '2025-03-17',
      payers: [{ personId: 'p1', amount: 5000 }],
      splits: [
        { personId: 'p1', amount: 1000 }, { personId: 'p2', amount: 1000 },
        { personId: 'p3', amount: 1000 }, { personId: 'p4', amount: 1000 },
        { personId: 'p5', amount: 1000 },
      ],
      splitType: 'equal',
    },
    {
      id: 'e7', description: 'Breakfast Cafe', amount: 2000, category: '🍽️ Food',
      note: 'Artjuna cafe breakfast', date: '2025-03-17',
      payers: [{ personId: 'p2', amount: 2000 }],
      splits: [
        { personId: 'p1', amount: 400 }, { personId: 'p2', amount: 400 },
        { personId: 'p3', amount: 400 }, { personId: 'p4', amount: 400 },
        { personId: 'p5', amount: 400 },
      ],
      splitType: 'equal',
    },
    {
      id: 'e8', description: 'Souvenirs & Shopping', amount: 3500, category: '🛍️ Shopping',
      note: 'Saturday Night Market', date: '2025-03-18',
      payers: [{ personId: 'p3', amount: 2000 }, { personId: 'p4', amount: 1500 }],
      splits: [
        { personId: 'p1', amount: 700 }, { personId: 'p2', amount: 700 },
        { personId: 'p3', amount: 700 }, { personId: 'p4', amount: 700 },
        { personId: 'p5', amount: 700 },
      ],
      splitType: 'equal',
    },
    {
      id: 'e9', description: 'Sunset Cruise', amount: 7500, category: '🚢 Activities',
      note: 'Private boat with BBQ', date: '2025-03-18',
      payers: [{ personId: 'p1', amount: 7500 }],
      splits: [
        { personId: 'p1', amount: 1500 }, { personId: 'p2', amount: 1500 },
        { personId: 'p3', amount: 1500 }, { personId: 'p4', amount: 1500 },
        { personId: 'p5', amount: 1500 },
      ],
      splitType: 'equal',
    },
    {
      id: 'e10', description: 'Airport Taxi', amount: 2500, category: '🛵 Transport',
      note: 'Taxi to Dabolim Airport', date: '2025-03-19',
      payers: [{ personId: 'p4', amount: 2500 }],
      splits: [
        { personId: 'p1', amount: 500 }, { personId: 'p2', amount: 500 },
        { personId: 'p3', amount: 500 }, { personId: 'p4', amount: 500 },
        { personId: 'p5', amount: 500 },
      ],
      splitType: 'equal',
    },
  ],
};
