# Stepwise - Shoe Marketplace App

**Stepwise** is a dynamic e-commerce platform that blends a diverse shoe collection with an intuitive, stylish shopping experience. Designed for trendsetters and everyday shoppers alike, Stepwise offers curated selections, smart recommendations, and seamless navigation to make finding the perfect pair effortless.

## Features

- 🔐 **Firebase Authentication** - Secure login and signup
- 👟 **Shoe Catalog** - Browse sneakers, heels, boots, and sandals
- 🛒 **Shopping Cart** - Add, remove, and manage items
- ⚙️ **Admin Panel** - Full CRUD operations for product management
- 🎨 **Blue Theme** - Modern, clean design with blue and white colors
- 📱 **Responsive Design** - Works on all screen sizes
- 🔍 **Search & Filter** - Find shoes by name, brand, or category
- ⭐ **Ratings & Reviews** - User feedback system (ready for implementation)

## Technology Stack

- **React Native** with Expo
- **TypeScript** for type safety
- **NativeWind (Tailwind CSS)** for styling
- **Firebase Authentication** for user management
- **Cloud Firestore** for database
- **Firebase Storage** for images
- **Expo Router** for navigation

## Project Information

- **Developer**: Angielica L Hermosa
- **Course**: BSIT 3 - E
- **Project Type**: E-commerce Mobile Application

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- Firebase project

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/angielicahermosa/gelcastore.git
   cd gelcastore
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Firebase Setup**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Create a Firestore database
   - Update `firebaseConfig.js` with your Firebase configuration

4. **Run the application**
   ```bash
   npm start
   ```

5. **First Run**
   - The app will show an initialization screen
   - Choose to seed the database with sample shoe data
   - Create an account or sign in

## App Structure

```
app/
├── (tabs)/
│   ├── index.tsx      # Home screen with shoe catalog
│   ├── cart.tsx       # Shopping cart
│   ├── profile.tsx    # User profile
│   └── about.tsx      # About page
├── admin/
│   ├── dashboard.tsx  # Admin dashboard
│   ├── products.tsx   # Product management
│   ├── orders.tsx     # Order management
│   └── users.tsx      # User management
├── login.tsx          # Login screen
├── signup.tsx         # Signup screen
├── init.tsx           # Initialization screen
└── _layout.tsx        # Root layout with auth provider

components/
├── AuthWrapper.tsx    # Authentication wrapper component
├── ProductModal.tsx   # Product details modal
└── ...               # Other components

contexts/
├── AuthContext.tsx    # Authentication context
└── CartContext.tsx    # Shopping cart context

types/
└── index.ts          # TypeScript type definitions

utils/
├── seedData.ts       # Sample data seeder
├── createAdminAccount.ts
└── verifyAdminAccount.ts
```

## Features Overview

### Authentication
- User registration and login
- Secure password handling
- User session management
- Profile management with photo upload

### Shoe Catalog
- Browse shoes by category (sneakers, heels, boots, sandals)
- Search functionality
- Featured shoes section
- Product details with images, prices, and ratings
- Real-time data updates

### Shopping Cart
- Add/remove items
- Quantity management
- Price calculation
- Real-time cart synchronization
- Checkout process (ready for payment integration)

### Admin Panel
- Complete product management (CRUD)
- Real-time order management
- User management system
- Dashboard with statistics
- Role-based access control

### User Profile
- Profile picture upload
- Personal information management
- Account settings
- Order history

## Database Schema

#### Users Collection
```typescript
{
  id: string;
  email: string;
  displayName: string;
  photoURL?: string;
  phone?: string;
  address?: string;
  bio?: string;
  preferences: {
    favoriteCategories: string[];
    size: string;
    style: string[];
  };
  role: 'user' | 'admin';
  isActive?: boolean;
  lastLoginAt?: Date;
  createdAt: Date;
  updatedAt?: Date;
}
```

#### Shoes Collection
```typescript
{
  id: string;
  name: string;
  brand: string;
  category: 'sneakers' | 'heels' | 'boots' | 'sandals';
  price: number;
  originalPrice?: number;
  description: string;
  images: string[];
  sizes: string[];
  colors: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  featured: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

## Development

### Adding New Features
1. Create new components in the `components/` directory
2. Add new screens in the `app/` directory
3. Update types in `types/index.ts`
4. Add Firebase functions as needed

### Styling with Tailwind CSS
The app uses **NativeWind** (Tailwind CSS for React Native) for styling:

#### Custom Color Palette
```javascript
// tailwind.config.js
colors: {
  primary: {
    50: '#eff6ff',
    500: '#3b82f6',  // Main blue
    900: '#1e3a8a',  // Deep blue
  },
  secondary: {
    50: '#f8fafc',   // Light gray
    500: '#64748b',  // Medium gray
  }
}
```

## Deployment

### Expo Build
```bash
expo build:android
expo build:ios
```

### Web Deployment
```bash
expo build:web
```

## Future Enhancements

- [ ] Payment integration (Stripe, PayPal)
- [ ] Order tracking system
- [ ] Push notifications
- [ ] User reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search filters
- [ ] Social media integration
- [ ] Multi-language support

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for educational purposes as part of BSIT coursework.

## Contact

**Developer**: Angielica L Hermosa  
**Email**: [Your Email]  
**Course**: BSIT 3 - E

---

*Stepwise - Where every step is a statement of style* 👟✨
