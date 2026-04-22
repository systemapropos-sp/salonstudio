import type { Stylist, Service, Appointment, GalleryImage, Testimonial, Profile, Expense, InventoryItem, Client, Purchase, GiftCard, DailyRegister, Commission } from '@/types';

export const mockStylists: Stylist[] = [
  { id: 's1', profile_id: 'p1', name: 'Camila Torres', avatar: '/stylist-1.jpg', bio: 'Experta en coloracion y tratamientos capilares con 10 anios de experiencia.', specialties: ['Color', 'Tratamientos'], rating: 4.9, reviewCount: 134, priceFrom: 35, active: true, workHours: { mon: { start: '09:00', end: '18:00' }, tue: { start: '09:00', end: '18:00' }, wed: { start: '09:00', end: '18:00' }, thu: { start: '09:00', end: '18:00' }, fri: { start: '09:00', end: '18:00' }, sat: { start: '10:00', end: '16:00' }, sun: null } },
  { id: 's2', profile_id: 'p2', name: 'Diego Herrera', avatar: '/stylist-2.jpg', bio: 'Barbero profesional especializado en cortes modernos y afeitado.', specialties: ['Cortes Hombre', 'Barba'], rating: 4.8, reviewCount: 98, priceFrom: 20, active: true, workHours: { mon: { start: '10:00', end: '19:00' }, tue: { start: '10:00', end: '19:00' }, wed: { start: '10:00', end: '19:00' }, thu: { start: '10:00', end: '19:00' }, fri: { start: '10:00', end: '19:00' }, sat: { start: '09:00', end: '17:00' }, sun: null } },
  { id: 's3', profile_id: 'p3', name: 'Sofia Reyes', avatar: '/stylist-3.jpg', bio: 'Maquillista profesional y estilista para eventos especiales.', specialties: ['Maquillaje', 'Peinados'], rating: 4.9, reviewCount: 167, priceFrom: 40, active: true, workHours: { mon: { start: '09:00', end: '17:00' }, tue: { start: '09:00', end: '17:00' }, wed: { start: '09:00', end: '17:00' }, thu: { start: '09:00', end: '17:00' }, fri: { start: '09:00', end: '17:00' }, sat: { start: '10:00', end: '15:00' }, sun: null } },
  { id: 's4', profile_id: 'p4', name: 'Yuki Sato', avatar: '/stylist-4.jpg', bio: 'Especialista en coloracion creativa y tecnicas japonesas.', specialties: ['Color Creativo', 'Balayage'], rating: 4.7, reviewCount: 89, priceFrom: 45, active: true, workHours: { mon: { start: '11:00', end: '20:00' }, tue: { start: '11:00', end: '20:00' }, wed: { start: '11:00', end: '20:00' }, thu: { start: '11:00', end: '20:00' }, fri: { start: '11:00', end: '20:00' }, sat: { start: '10:00', end: '18:00' }, sun: { start: '12:00', end: '16:00' } } },
  { id: 's5', profile_id: 'p5', name: 'Diana Cooper', avatar: '/stylist-5.jpg', bio: 'Esteticista experta en faciales, tratamientos de piel y depilacion.', specialties: ['Faciales', 'Spa', 'Cejas'], rating: 4.8, reviewCount: 120, priceFrom: 30, active: true, workHours: { mon: { start: '08:00', end: '17:00' }, tue: { start: '08:00', end: '17:00' }, wed: { start: '08:00', end: '17:00' }, thu: { start: '08:00', end: '17:00' }, fri: { start: '08:00', end: '17:00' }, sat: { start: '09:00', end: '15:00' }, sun: null } },
  { id: 's6', profile_id: 'p6', name: 'Luna Rivera', avatar: '/stylist-6.jpg', bio: 'Artista del color. Transformaciones vibrantes y unicas.', specialties: ['Color Vivo', 'Mechas'], rating: 4.9, reviewCount: 210, priceFrom: 40, active: true, workHours: { mon: { start: '10:00', end: '19:00' }, tue: { start: '10:00', end: '19:00' }, wed: { start: '10:00', end: '19:00' }, thu: { start: '10:00', end: '19:00' }, fri: { start: '10:00', end: '19:00' }, sat: { start: '09:00', end: '18:00' }, sun: { start: '11:00', end: '15:00' } } },
];

export const mockServices: Record<string, Service[]> = {
  s1: [
    { id: 'sv1', stylist_id: 's1', name: 'Corte de Dama', price: 35, duration: 45, category: 'Corte', active: true },
    { id: 'sv2', stylist_id: 's1', name: 'Balayage', price: 120, duration: 180, category: 'Color', active: true },
    { id: 'sv3', stylist_id: 's1', name: 'Tratamiento Hidratante', price: 55, duration: 60, category: 'Tratamiento', active: true },
    { id: 'sv4', stylist_id: 's1', name: 'Alisado Keratina', price: 150, duration: 150, category: 'Tratamiento', active: true },
  ],
  s2: [
    { id: 'sv5', stylist_id: 's2', name: 'Corte Caballero', price: 20, duration: 30, category: 'Corte', active: true },
    { id: 'sv6', stylist_id: 's2', name: 'Arreglo de Barba', price: 15, duration: 20, category: 'Barba', active: true },
    { id: 'sv7', stylist_id: 's2', name: 'Corte + Barba', price: 30, duration: 45, category: 'Paquete', active: true },
    { id: 'sv8', stylist_id: 's2', name: 'Afeitado Tradicional', price: 25, duration: 30, category: 'Barba', active: true },
  ],
  s3: [
    { id: 'sv9', stylist_id: 's3', name: 'Maquillaje Social', price: 50, duration: 60, category: 'Maquillaje', active: true },
    { id: 'sv10', stylist_id: 's3', name: 'Peinado para Evento', price: 60, duration: 75, category: 'Peinado', active: true },
    { id: 'sv11', stylist_id: 's3', name: 'Maquillaje Novia', price: 120, duration: 90, category: 'Maquillaje', active: true },
    { id: 'sv12', stylist_id: 's3', name: 'Clase de Automaquillaje', price: 80, duration: 90, category: 'Clase', active: true },
  ],
  s4: [
    { id: 'sv13', stylist_id: 's4', name: 'Color Creativo', price: 85, duration: 180, category: 'Color', active: true },
    { id: 'sv14', stylist_id: 's4', name: 'Mechas Californianas', price: 95, duration: 150, category: 'Color', active: true },
    { id: 'sv15', stylist_id: 's4', name: 'Decoloracion Total', price: 70, duration: 120, category: 'Color', active: true },
    { id: 'sv16', stylist_id: 's4', name: 'Retoque de Raiz', price: 45, duration: 75, category: 'Color', active: true },
  ],
  s5: [
    { id: 'sv17', stylist_id: 's5', name: 'Facial Hidratante', price: 45, duration: 60, category: 'Facial', active: true },
    { id: 'sv18', stylist_id: 's5', name: 'Depilacion Cejas', price: 12, duration: 15, category: 'Cejas', active: true },
    { id: 'sv19', stylist_id: 's5', name: 'Laminado de Cejas', price: 35, duration: 45, category: 'Cejas', active: true },
    { id: 'sv20', stylist_id: 's5', name: 'Limpieza Facial Profunda', price: 55, duration: 75, category: 'Facial', active: true },
  ],
  s6: [
    { id: 'sv21', stylist_id: 's6', name: 'Mechas Balayage', price: 110, duration: 180, category: 'Color', active: true },
    { id: 'sv22', stylist_id: 's6', name: 'Tinte Full Color', price: 65, duration: 90, category: 'Color', active: true },
    { id: 'sv23', stylist_id: 's6', name: 'Olaplex Treatment', price: 40, duration: 30, category: 'Tratamiento', active: true },
    { id: 'sv24', stylist_id: 's6', name: 'Corte + Color', price: 85, duration: 150, category: 'Paquete', active: true },
  ],
};

export const mockAppointments: Appointment[] = [
  { id: 'a1', client_id: 'c1', client_name: 'Maria Gonzalez', stylist_id: 's1', stylist_name: 'Camila Torres', services: ['Balayage', 'Tratamiento Hidratante'], date: '2026-04-24', time: '14:00', duration: 240, total: 175, status: 'confirmed', phone: '+15551234567' },
  { id: 'a2', client_id: 'c1', client_name: 'Maria Gonzalez', stylist_id: 's3', stylist_name: 'Sofia Reyes', services: ['Maquillaje Novia'], date: '2026-04-10', time: '11:00', duration: 90, total: 120, status: 'completed', phone: '+15551234567' },
  { id: 'a3', client_id: 'c2', client_name: 'Lucia Fernandez', stylist_id: 's5', stylist_name: 'Diana Cooper', services: ['Facial Hidratante', 'Laminado de Cejas'], date: '2026-04-25', time: '15:30', duration: 105, total: 80, status: 'pending', phone: '+15559876543' },
  { id: 'a4', client_id: 'c3', client_name: 'Carmen Ruiz', stylist_id: 's6', stylist_name: 'Luna Rivera', services: ['Mechas Balayage'], date: '2026-04-23', time: '13:00', duration: 180, total: 110, status: 'confirmed', phone: '+15555678901' },
  { id: 'a5', client_id: 'c1', client_name: 'Maria Gonzalez', stylist_id: 's4', stylist_name: 'Yuki Sato', services: ['Color Creativo'], date: '2026-03-28', time: '16:00', duration: 180, total: 85, status: 'cancelled', phone: '+15551234567' },
];

export const mockGalleryImages: GalleryImage[] = [
  { id: 'g1', stylist_id: 's1', stylist_name: 'Camila Torres', image_url: '/gallery-1.jpg', title: 'Balayage Perfecto', category: 'Color' },
  { id: 'g2', stylist_id: 's3', stylist_name: 'Sofia Reyes', image_url: '/gallery-2.jpg', title: 'Peinado de Novia', category: 'Peinado' },
  { id: 'g3', stylist_id: 's3', stylist_name: 'Sofia Reyes', image_url: '/gallery-3.jpg', title: 'Maquillaje Glam', category: 'Maquillaje' },
  { id: 'g4', stylist_id: 's5', stylist_name: 'Diana Cooper', image_url: '/gallery-4.jpg', title: 'Facial Spa', category: 'Facial' },
  { id: 'g5', stylist_id: 's2', stylist_name: 'Diego Herrera', image_url: '/gallery-5.jpg', title: 'Corte Moderno', category: 'Corte' },
  { id: 'g6', stylist_id: 's6', stylist_name: 'Luna Rivera', image_url: '/gallery-6.jpg', title: 'Color Vivo', category: 'Color' },
];

export const mockTestimonials: Testimonial[] = [
  { id: 't1', quote: 'Camila hizo magia con mi cabello. El balayage quedo espectacular y el trato fue increible.', author: 'Maria G.', rating: 5 },
  { id: 't2', quote: 'El maquillaje de Sofia para mi boda fue un sueno. Todos quedaron impresionados.', author: 'Lucia F.', rating: 5 },
  { id: 't3', quote: 'Luna transformo mi cabello por completo. El color vivo es increible, la recomiendo 100%.', author: 'Carmen R.', rating: 5 },
];

export const mockAdminProfiles: Profile[] = [
  { id: 'admin1', name: 'Admin Salon', phone: '+15550000000', role: 'admin', created_at: '2025-01-01' },
  { id: 'c1', name: 'Maria Gonzalez', phone: '+15551234567', role: 'client', created_at: '2026-01-15' },
  { id: 'c2', name: 'Lucia Fernandez', phone: '+15559876543', role: 'client', created_at: '2026-02-20' },
  { id: 'c3', name: 'Carmen Ruiz', phone: '+15555678901', role: 'client', created_at: '2026-03-05' },
];

/* ─── EXPENSES ─── */
export const mockExpenses: Expense[] = [
  { id: 'e1', date: '2026-04-01', category: 'rent', description: 'Alquiler mensual del salon', amount: 3200, paid: true },
  { id: 'e2', date: '2026-04-02', category: 'supplies', description: 'Tintes Wella y productos Schwarzkopf', amount: 680, paid: true },
  { id: 'e3', date: '2026-04-03', category: 'utilities', description: 'Electricidad y agua', amount: 240, paid: true },
  { id: 'e4', date: '2026-04-05', category: 'salary', description: 'Nomina estilistas', amount: 6200, paid: true },
  { id: 'e5', date: '2026-04-08', category: 'marketing', description: 'Campaña Instagram/Facebook', amount: 200, paid: true },
  { id: 'e6', date: '2026-04-10', category: 'equipment', description: 'Sillas hidraulicas nuevas x2', amount: 450, paid: true },
  { id: 'e7', date: '2026-04-12', category: 'supplies', description: 'Toallas, capas y accesorios', amount: 180, paid: true },
  { id: 'e8', date: '2026-04-15', category: 'utilities', description: 'Internet y telefono', amount: 120, paid: true },
  { id: 'e9', date: '2026-04-18', category: 'supplies', description: 'Productos Olaplex restock', amount: 350, paid: false },
  { id: 'e10', date: '2026-04-20', category: 'marketing', description: 'Flyers y material impreso', amount: 85, paid: false },
  { id: 'e11', date: '2026-04-22', category: 'equipment', description: 'Secador profesional Dyson', amount: 420, paid: false },
];

/* ─── INVENTORY ─── */
export const mockInventory: InventoryItem[] = [
  { id: 'i1', name: 'Tinte Wella Koleston', category: 'Tintes', quantity: 24, minStock: 10, unitCost: 8.50, supplier: 'BeautyPro Supply', lastRestocked: '2026-04-02' },
  { id: 'i2', name: 'Shampoo Kerastase', category: 'Cuidado', quantity: 6, minStock: 8, unitCost: 22.00, supplier: 'Loreal Pro', lastRestocked: '2026-03-20' },
  { id: 'i3', name: 'Olaplex No.3', category: 'Tratamientos', quantity: 15, minStock: 5, unitCost: 18.00, supplier: 'Olaplex Direct', lastRestocked: '2026-04-10' },
  { id: 'i4', name: 'Oxidante 20/30/40 Vol', category: 'Quimicos', quantity: 18, minStock: 6, unitCost: 5.50, supplier: 'BeautyPro Supply', lastRestocked: '2026-04-05' },
  { id: 'i5', name: 'Capas desechables (paq. 50)', category: 'Desechables', quantity: 3, minStock: 5, unitCost: 12.00, supplier: 'Salon Depot', lastRestocked: '2026-03-15' },
  { id: 'i6', name: 'Guantes de latex (caja)', category: 'Desechables', quantity: 8, minStock: 3, unitCost: 8.00, supplier: 'MediSupply', lastRestocked: '2026-04-12' },
  { id: 'i7', name: 'Cera depilatoria (lata)', category: 'Depilacion', quantity: 4, minStock: 3, unitCost: 15.00, supplier: 'WaxPro', lastRestocked: '2026-03-25' },
  { id: 'i8', name: 'Laca de peinar Sebastian', category: 'Styling', quantity: 10, minStock: 5, unitCost: 14.50, supplier: 'BeautyPro Supply', lastRestocked: '2026-04-01' },
];

/* ─── CLIENTS ─── */
export const mockClients: Client[] = [
  { id: 'c1', name: 'Maria Gonzalez', phone: '+15551234567', email: 'maria@email.com', visits: 14, totalSpent: 1420, lastVisit: '2026-04-24', favoriteStylist: 'Camila Torres', notes: 'Prefiere productos veganos' },
  { id: 'c2', name: 'Lucia Fernandez', phone: '+15559876543', email: 'lucia@email.com', visits: 9, totalSpent: 680, lastVisit: '2026-04-25', favoriteStylist: 'Sofia Reyes' },
  { id: 'c3', name: 'Carmen Ruiz', phone: '+15555678901', email: 'carmen@email.com', visits: 18, totalSpent: 2100, lastVisit: '2026-04-23', favoriteStylist: 'Luna Rivera', notes: 'VIP - trae a su familia' },
  { id: 'c4', name: 'Patricia Morales', phone: '+15552345678', visits: 6, totalSpent: 390, lastVisit: '2026-04-20', favoriteStylist: 'Diana Cooper' },
  { id: 'c5', name: 'Elena Castro', phone: '+15558765432', email: 'elena@email.com', visits: 4, totalSpent: 220, lastVisit: '2026-04-18' },
  { id: 'c6', name: 'Roberto Silva', phone: '+15553456789', visits: 22, totalSpent: 1950, lastVisit: '2026-04-22', favoriteStylist: 'Diego Herrera', notes: 'Viene cada 2 semanas' },
  { id: 'c7', name: 'Isabella Mendez', phone: '+15557654321', email: 'isa@email.com', visits: 7, totalSpent: 510, lastVisit: '2026-04-19', favoriteStylist: 'Camila Torres' },
  { id: 'c8', name: 'Daniela Ortiz', phone: '+15554567890', visits: 3, totalSpent: 140, lastVisit: '2026-04-15' },
];

/* ─── PURCHASES ─── */
export const mockPurchases: Purchase[] = [
  { id: 'pur1', date: '2026-04-02', supplier: 'BeautyPro Supply', items: [{ name: 'Tinte Wella x24 unid.', qty: 1, unitPrice: 204 }, { name: 'Oxidante 20/30/40 Vol x12', qty: 1, unitPrice: 66 }], total: 270, status: 'received' },
  { id: 'pur2', date: '2026-04-08', supplier: 'Olaplex Direct', items: [{ name: 'Olaplex No.3 x20', qty: 1, unitPrice: 360 }], total: 360, status: 'received' },
  { id: 'pur3', date: '2026-04-15', supplier: 'Salon Depot', items: [{ name: 'Secadores Dyson x2', qty: 1, unitPrice: 840 }, { name: 'Planchas GHD x2', qty: 1, unitPrice: 380 }], total: 1220, status: 'pending' },
  { id: 'pur4', date: '2026-04-18', supplier: 'Loreal Pro', items: [{ name: 'Shampoo Kerastase x12', qty: 1, unitPrice: 264 }], total: 264, status: 'pending' },
];

/* ─── GIFT CARDS ─── */
export const mockGiftCards: GiftCard[] = [
  { id: 'gc1', code: 'SALON-LOVE-001', balance: 75, originalAmount: 75, purchaserName: 'Carlos Martinez', issueDate: '2026-04-01', expiryDate: '2027-04-01', active: true },
  { id: 'gc2', code: 'GIFT-GOLD-042', balance: 50, originalAmount: 100, purchaserName: 'Ana Perez', issueDate: '2026-03-15', expiryDate: '2027-03-15', active: true },
  { id: 'gc3', code: 'SPA-RELAX-089', balance: 60, originalAmount: 60, purchaserName: 'Luis Sanchez', issueDate: '2026-04-10', expiryDate: '2027-04-10', active: true },
  { id: 'gc4', code: 'COLOR-FUN-156', balance: 0, originalAmount: 80, purchaserName: 'Diana Flores', issueDate: '2026-02-20', expiryDate: '2027-02-20', active: false },
];

/* ─── DAILY REGISTER ─── */
export const mockDailyRegisters: DailyRegister[] = [
  { id: 'dr1', date: '2026-04-17', openingBalance: 300, cashSales: 520, cardSales: 680, tips: 120, expenses: 85, closingBalance: 1535, appointmentCount: 16 },
  { id: 'dr2', date: '2026-04-18', openingBalance: 300, cashSales: 640, cardSales: 890, tips: 150, expenses: 110, closingBalance: 1870, appointmentCount: 21 },
  { id: 'dr3', date: '2026-04-19', openingBalance: 300, cashSales: 410, cardSales: 560, tips: 90, expenses: 65, closingBalance: 1295, appointmentCount: 13 },
  { id: 'dr4', date: '2026-04-20', openingBalance: 300, cashSales: 780, cardSales: 1020, tips: 180, expenses: 130, closingBalance: 2150, appointmentCount: 26 },
  { id: 'dr5', date: '2026-04-21', openingBalance: 300, cashSales: 590, cardSales: 760, tips: 130, expenses: 95, closingBalance: 1685, appointmentCount: 19 },
  { id: 'dr6', date: '2026-04-22', openingBalance: 300, cashSales: 680, cardSales: 920, tips: 160, expenses: 100, closingBalance: 1960, appointmentCount: 23 },
];

/* ─── COMMISSIONS ─── */
export const mockCommissions: Commission[] = [
  { stylistId: 's1', stylistName: 'Camila Torres', period: 'Abril 2026', servicesRevenue: 4200, productSales: 280, commissionRate: 0.45, commissionAmount: 2016, tips: 420 },
  { stylistId: 's2', stylistName: 'Diego Herrera', period: 'Abril 2026', servicesRevenue: 3100, productSales: 120, commissionRate: 0.45, commissionAmount: 1449, tips: 310 },
  { stylistId: 's3', stylistName: 'Sofia Reyes', period: 'Abril 2026', servicesRevenue: 4800, productSales: 180, commissionRate: 0.45, commissionAmount: 2241, tips: 580 },
  { stylistId: 's4', stylistName: 'Yuki Sato', period: 'Abril 2026', servicesRevenue: 3500, productSales: 220, commissionRate: 0.45, commissionAmount: 1674, tips: 350 },
  { stylistId: 's5', stylistName: 'Diana Cooper', period: 'Abril 2026', servicesRevenue: 2900, productSales: 150, commissionRate: 0.45, commissionAmount: 1372.5, tips: 290 },
  { stylistId: 's6', stylistName: 'Luna Rivera', period: 'Abril 2026', servicesRevenue: 5100, productSales: 420, commissionRate: 0.45, commissionAmount: 2484, tips: 620 },
];
