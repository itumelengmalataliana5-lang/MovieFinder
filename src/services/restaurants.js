import axios from 'axios';

const FSQ_KEY = process.env.REACT_APP_FSQ_API_KEY; // Foursquare Places API key

// Rich mock data for development
const MOCK_RESTAURANTS = [
  {
    fsq_id: 'mock1',
    name: 'The Golden Bistro',
    rating: 4.5,
    review_count: 128,
    price: '$$',
    categories: [
      { id: 1, name: 'French' },
      { id: 2, name: 'European' }
    ],
    location: {
      formatted_address: '123 Gourmet Avenue, Foodville, FK 12345',
      locality: 'Foodville',
      region: 'FK'
    },
    description: 'An elegant French bistro serving classic dishes with a modern twist. Known for their exquisite wine selection and romantic atmosphere.',
    hours: 'Mon-Sat: 11:30 AM - 10:00 PM',
    tel: '+1 (555) 123-4567',
    website: 'https://example.com/golden-bistro',
    photo: null // Add default photo path here
  },
  {
    fsq_id: 'mock2',
    name: 'Sushi Master',
    rating: 4.8,
    review_count: 256,
    price: '$$$',
    categories: [
      { id: 3, name: 'Japanese' },
      { id: 4, name: 'Sushi' }
    ],
    location: {
      formatted_address: '456 Ocean Drive, Foodville, FK 12345',
      locality: 'Foodville',
      region: 'FK'
    },
    description: 'Premium sushi restaurant featuring fresh daily catches and creative rolls. Intimate omakase experience available by reservation.',
    hours: 'Tue-Sun: 12:00 PM - 11:00 PM',
    tel: '+1 (555) 123-8900',
    website: 'https://example.com/sushi-master',
    photo: null
  },
  {
    fsq_id: 'mock3',
    name: 'Mama\'s Kitchen',
    rating: 4.6,
    review_count: 412,
    price: '$$',
    categories: [
      { id: 5, name: 'Italian' },
      { id: 6, name: 'Pizza' }
    ],
    location: {
      formatted_address: '789 Pasta Lane, Foodville, FK 12345',
      locality: 'Foodville',
      region: 'FK'
    },
    description: 'Family-owned Italian restaurant serving authentic recipes passed down through generations. Famous for homemade pasta and wood-fired pizzas.',
    hours: 'Daily: 11:00 AM - 10:00 PM',
    tel: '+1 (555) 123-5678',
    website: 'https://example.com/mamas-kitchen',
    photo: null
  }
];

export async function searchRestaurants(query, near) {
  // If no API key provided, return filtered mock results
  if (!FSQ_KEY) {
    const q = query?.toLowerCase() || '';
    const n = near?.toLowerCase() || '';
    return MOCK_RESTAURANTS.filter(r => 
      r.name.toLowerCase().includes(q) ||
      r.categories.some(c => c.name.toLowerCase().includes(q)) ||
      r.location.locality.toLowerCase().includes(n)
    );
  }

  const res = await axios.get('https://api.foursquare.com/v3/places/search', {
    headers: { Authorization: FSQ_KEY },
    params: { query, near: near || 'City', limit: 20 }
  });
  
  return (res.data.results || []).map(i => ({
    fsq_id: i.fsq_id,
    name: i.name,
    rating: i.rating,
    review_count: i.stats?.total_ratings,
    price: i.price,
    categories: i.categories,
    location: i.location,
    description: i.description,
    hours: i.hours_summary,
    tel: i.tel,
    website: i.website,
    photo: i.photos?.[0]?.prefix + 'original' + i.photos?.[0]?.suffix
  }));
}

export async function getRestaurantDetails(fsq_id) {
  if (!FSQ_KEY) {
    const mock = MOCK_RESTAURANTS.find(r => r.fsq_id === fsq_id);
    return mock || { 
      ...MOCK_RESTAURANTS[0], 
      fsq_id, 
      name: 'Sample Restaurant',
      description: 'This is a sample restaurant entry for development.'
    };
  }

  const res = await axios.get(`https://api.foursquare.com/v3/places/${fsq_id}`, {
    headers: { Authorization: FSQ_KEY }
  });
  
  const d = res.data;
  return {
    id: d.fsq_id,
    name: d.name,
    rating: d.rating,
    review_count: d.stats?.total_ratings,
    price: d.price,
    categories: d.categories,
    location: d.location,
    description: d.description,
    hours: d.hours_summary,
    tel: d.tel,
    website: d.website,
    photo: d.photos?.[0]?.prefix + 'original' + d.photos?.[0]?.suffix
  };
}
