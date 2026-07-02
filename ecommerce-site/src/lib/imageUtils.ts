/**
 * Utility to map search terms and categories to reliable, high-resolution,
 * fast-loading Unsplash images. This avoids reliance on slow or unstable image generation models
 * and ensures 100% successful image loads.
 */
export function getUnsplashImage(productName: string, category?: string): string {
  const name = productName.toLowerCase();

  // Food / Bread
  if (name.includes('bread') || name.includes('roti') || name.includes('bakery') || name.includes('food') || name.includes('baking')) {
    return 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80';
  }
  // Watches
  if (name.includes('watch') || name.includes('smartwatch') || name.includes('clock') || name.includes('time')) {
    return 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80';
  }
  // Audio
  if (name.includes('earbud') || name.includes('airpods') || name.includes('headphone') || name.includes('audio') || name.includes('sound') || name.includes('earphone')) {
    return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80';
  }
  // Phones / Smartphones
  if (name.includes('phone') || name.includes('mobile') || name.includes('smartphone') || name.includes('iphone') || name.includes('android')) {
    return 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&auto=format&fit=crop&q=80';
  }
  // Computing / Laptops
  if (name.includes('laptop') || name.includes('computer') || name.includes('macbook') || name.includes('monitor') || name.includes('pc') || name.includes('screen')) {
    return 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=80';
  }
  // Bags / Accessories
  if (name.includes('bag') || name.includes('backpack') || name.includes('duffel') || name.includes('handbag') || name.includes('wallet') || name.includes('purse') || name.includes('travel')) {
    return 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80';
  }
  // Bottles
  if (name.includes('water bottle') || name.includes('bottle') || name.includes('flask') || name.includes('thermos') || name.includes('mug') || name.includes('cup')) {
    return 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&auto=format&fit=crop&q=80';
  }
  // Input devices
  if (name.includes('mouse') || name.includes('keyboard') || name.includes('trackpad') || name.includes('controller') || name.includes('joystick')) {
    return 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=600&auto=format&fit=crop&q=80';
  }
  // Drones
  if (name.includes('drone') || name.includes('quadcopter') || name.includes('uav') || name.includes('helicopter')) {
    return 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=600&auto=format&fit=crop&q=80';
  }
  // Cameras
  if (name.includes('camera') || name.includes('gopro') || name.includes('dslr') || name.includes('video') || name.includes('cam')) {
    return 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80';
  }
  // Furniture
  if (name.includes('chair') || name.includes('desk') || name.includes('sofa') || name.includes('furniture') || name.includes('table')) {
    return 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&auto=format&fit=crop&q=80';
  }
  // Fitness / Gym / Sports
  if (name.includes('yoga') || name.includes('mat') || name.includes('fitness') || name.includes('gym') || name.includes('resistance band') || name.includes('dumbbell') || name.includes('gripper') || name.includes('roller') || name.includes('workout') || name.includes('exercise')) {
    return 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80';
  }
  // Perfumes
  if (name.includes('perfume') || name.includes('fragrance') || name.includes('scent') || name.includes('cologne') || name.includes('spray')) {
    return 'https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&auto=format&fit=crop&q=80';
  }
  // Beauty / Grooming / Personal Care
  if (name.includes('shampoo') || name.includes('skincare') || name.includes('soap') || name.includes('hair') || name.includes('cream') || name.includes('lotion') || name.includes('oil') || name.includes('balm') || name.includes('sunscreen') || name.includes('shaver') || name.includes('straightener') || name.includes('dryer') || name.includes('toothbrush') || name.includes('lip') || name.includes('makeup')) {
    return 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?w=600&auto=format&fit=crop&q=80';
  }
  // Kitchen appliances
  if (name.includes('coffee') || name.includes('maker') || name.includes('kettle') || name.includes('fryer') || name.includes('cooker') || name.includes('beans') || name.includes('machine') || name.includes('blender') || name.includes('toaster')) {
    return 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80';
  }
  // Lighting & Smart Home
  if (name.includes('lamp') || name.includes('light') || name.includes('led') || name.includes('bulb') || name.includes('humidifier') || name.includes('purifier') || name.includes('diffuser')) {
    return 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80';
  }
  // Speakers / Music Devices
  if (name.includes('speaker') || name.includes('bluetooth') || name.includes('soundbar') || name.includes('music') || name.includes('amplifier')) {
    return 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&auto=format&fit=crop&q=80';
  }
  // Sunglasses / Fashion
  if (name.includes('sunglasses') || name.includes('glass') || name.includes('spectacles') || name.includes('apparel') || name.includes('shoes') || name.includes('sneakers') || name.includes('boot') || name.includes('tshirt') || name.includes('shirt')) {
    return 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&auto=format&fit=crop&q=80';
  }

  // Fallbacks by Category
  if (category === 'under-499') {
    return 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&auto=format&fit=crop&q=80';
  }
  if (category === 'premium') {
    return 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&auto=format&fit=crop&q=80'; // premium plant/pot mockup
  }
  if (category === 'problem-solving') {
    return 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=600&auto=format&fit=crop&q=80';
  }

  // Default high-quality modern tech/gadget image
  return 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80';
}
