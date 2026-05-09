export interface Profile {
  id: string
  email: string | null
  full_name: string | null
  avatar_url: string | null
  phone: string | null
  college: string | null
  graduation_year: number | null
  bio: string | null
  is_verified: boolean
  created_at: string
  updated_at: string
}

export interface RoommatePreferences {
  id: string
  user_id: string
  sleep_schedule: 'early_bird' | 'night_owl' | 'flexible' | null
  cleanliness_level: number | null
  noise_tolerance: number | null
  guest_policy: 'never' | 'rarely' | 'sometimes' | 'often' | null
  smoking: boolean
  pets: boolean
  study_habits: 'at_home' | 'library' | 'both' | null
  budget_min: number | null
  budget_max: number | null
  preferred_location: string | null
  move_in_date: string | null
  looking_for_roommate: boolean
  created_at: string
  updated_at: string
}

export interface Accommodation {
  id: string
  owner_id: string
  title: string
  description: string | null
  type: 'room' | 'pg' | 'hostel' | 'apartment' | 'flat'
  price: number
  deposit: number | null
  address: string | null
  city: string | null
  locality: string | null
  latitude: number | null
  longitude: number | null
  amenities: string[]
  images: string[]
  available_from: string | null
  gender_preference: 'male' | 'female' | 'any' | null
  is_verified: boolean
  is_active: boolean
  views_count: number
  created_at: string
  updated_at: string
  owner?: Profile
}

export interface ExpenseGroup {
  id: string
  name: string
  description: string | null
  created_by: string
  image_url: string | null
  created_at: string
  members?: ExpenseGroupMember[]
  creator?: Profile
}

export interface ExpenseGroupMember {
  id: string
  group_id: string
  user_id: string
  joined_at: string
  user?: Profile
}

export interface Expense {
  id: string
  group_id: string
  paid_by: string
  title: string
  amount: number
  category: 'rent' | 'utilities' | 'groceries' | 'food' | 'transport' | 'entertainment' | 'other'
  description: string | null
  receipt_url: string | null
  split_type: 'equal' | 'exact' | 'percentage'
  created_at: string
  payer?: Profile
  splits?: ExpenseSplit[]
}

export interface ExpenseSplit {
  id: string
  expense_id: string
  user_id: string
  amount: number
  is_settled: boolean
  settled_at: string | null
  user?: Profile
}

export interface MarketplaceItem {
  id: string
  seller_id: string
  title: string
  description: string | null
  price: number
  original_price: number | null
  category: 'books' | 'electronics' | 'furniture' | 'clothing' | 'appliances' | 'sports' | 'other'
  condition: 'new' | 'like_new' | 'good' | 'fair' | 'poor'
  images: string[]
  location: string | null
  is_negotiable: boolean
  is_sold: boolean
  is_active: boolean
  views_count: number
  created_at: string
  updated_at: string
  seller?: Profile
}

export interface SavedItem {
  id: string
  user_id: string
  item_type: 'accommodation' | 'marketplace'
  item_id: string
  created_at: string
}

export interface Message {
  id: string
  sender_id: string
  receiver_id: string
  content: string
  is_read: boolean
  created_at: string
  sender?: Profile
  receiver?: Profile
}

export interface RoommateMatch {
  profile: Profile
  preferences: RoommatePreferences
  compatibility_score: number
  matching_factors: string[]
}
