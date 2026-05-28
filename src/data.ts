import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'aeroblade-stealth-14',
    name: 'AeroBlade Stealth 14',
    brand: 'AeroBlade',
    category: 'Ultrabooks',
    cpu: 'Core i7 / Ryzen 7',
    gpu: 'RTX 4060 8GB',
    ram: '32GB',
    storage: '1TB',
    price: 1899,
    badge: 'New',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEJ5ibNLxU1h_2E85rlLzQ1j_ZK38PJ3fJ6nc-Bs6wxg5xxcDkuMoxjauKq-4VkW4GG_GfK6rc7OS7nyRE9EflxfoczEmOH2XcmD4JByRXDlwxWyPpEoLHmi4S_a-ssSIRQFbV56QOqwnRLuc7ur9Y73APfLQoOuRB1PtbAm2lrVg10ooQLJE5oYY-XcNWCF8uvltOzcdJvo0CC9SyvS8EVRuQkjqB54baiyC1MqBLut2iaGrF0XxuVyGjjePsVLd7o9Yd64DCbx41',
    specs: {
      'Processor': 'Intel Core i7-13700H (14-Core, 24MB Cache, up to 5.0GHz)',
      'Graphics': 'NVIDIA® GeForce RTX™ 4060 8GB GDDR6',
      'Display': '14" QHD+ (2560 x 1600) 165Hz IPS Display',
      'Battery & Power': '75Whr battery, 180W Adapter',
      'Memory': '32GB LPDDR5 Dual-Channel',
      'Storage': '1TB NVMe PCIe Gen4 M.2 SSD'
    }
  },
  {
    id: 'aeroblade-pro-16',
    name: 'AeroBlade Pro 16',
    brand: 'AeroBlade',
    category: 'Ultrabooks',
    cpu: 'Core i9 / Ryzen 9',
    gpu: 'RTX 4080 12GB',
    ram: '32GB',
    storage: '2TB',
    price: 2499,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAzOlKYVu-v9V-37q5wbSRd-0VmOjG8vK3C1lQj_Uot68lBDFXXFL6OylxPVqoxnmbheBdq_dlz50G0A2wylyDuuWhsYBZLVGda8m5fPbq9skk1JFPdqZYakh4Z5DkP6HTDTVOoRyTE5ywEvEoxwX78x3NT8mk2O7J37LMnRCp6JntNr0qkIduE2hJSPk1EL3ZbjfWcObbcKciElTauJ_w7bUm66xMZA_Hz0SH85lw3aVor9bR-vNGrDKT9ZkHDj_wFNohxIQT8lIAm',
    specs: {
      'Processor': 'Intel Core i9-13900H (14-Core, 24MB Cache, up to 5.4GHz)',
      'Graphics': 'NVIDIA® GeForce RTX™ 4080 12GB GDDR6',
      'Display': '16" QHD+ (2560 x 1600) 240Hz, Mini-LED Display',
      'Battery & Power': '90Whr battery, 240W Power Adapter',
      'Memory': '32GB DDR5 5600MHz',
      'Storage': '2TB NVMe PCIe Gen4 M.2 SSD'
    }
  },
  {
    id: 'zenithworks-creator-15',
    name: 'ZenithWorks Creator 15',
    brand: 'ZenithSystems',
    category: 'Ultrabooks',
    cpu: 'Core i7 / Ryzen 7',
    gpu: 'Radeon 780M',
    ram: '32GB',
    storage: '1TB',
    price: 1299,
    originalPrice: 1499,
    badge: 'Sale',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAcQY9IFFnVXr86ToSyJs7O6nN7f0haFXN8x0nWuP9QT44afPMkJZXepuN1n-fC3acHxpb0MonDgXaq0iiXHT5AaKP9oX6N3-jXPvGdZ1QfIzq3XMOqgiJSTV2W4P3gs9IMquAPWU5jsBLZNz0nYgv0Bv7u3XdEZPNM96GhkbN9ppQWEosxZcqwWn7q5zLkx4hLcDNjYKGq310tx0kyhA40p1Dl8H2r_csjbc_hhdqxAC-ynjJkBFTWzvQEQiTbiodNpsCuiucqIL2Y',
    specs: {
      'Processor': 'AMD Ryzen 7 7840HS (8-Core, up to 5.1GHz)',
      'Graphics': 'AMD Radeon™ 780M Integrated Graphics',
      'Display': '15.6" QHD (2560 x 1440) 165Hz, 100% sRGB',
      'Battery & Power': '80Whr battery, 100W GaN Adapter',
      'Memory': '32GB LPDDR5x Dual-Channel',
      'Storage': '1TB NVMe PCIe Gen4 M.2 SSD'
    }
  },
  {
    id: 'novatech-probook-15',
    name: 'NovaTech ProBook 15',
    brand: 'NovaTech',
    category: 'Business',
    cpu: 'Core i5 / Ryzen 5',
    gpu: 'Intel Iris Xe',
    ram: '16GB',
    storage: '512GB',
    price: 899,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_4z3-q86-suzgfUEktVuVNMvt4aDlXbxK4GPd3PmMpkeUI4-KDjL4x8VkX74jmi3nODjy7N9v-wCppeg0clh1SC2AA4xMw0kFgLMOQ8pUi-FIRCEWuBHEQLpAwasRqDItWyE6u_-s58m7SrmVUbR8eRr6Dhaj2nBPSrVJ0HfNTenZrML27A0CJO_2hAmNTERR3BZmEQDy5px9xykQUrMKGOWp9WZl6QrvwUW9_FTYoyL3UP9_sGeYUjXy0OWyRSUSaWRS4DRT_6OH',
    specs: {
      'Processor': 'Intel Core i5-13500H (12-Core, up to 4.7GHz)',
      'Graphics': 'Intel® Iris® Xe Graphics',
      'Display': '15.6" Full HD (1920 x 1080) Matte IPS IPS',
      'Battery & Power': '56Whr battery, 65W charger',
      'Memory': '16GB DDR4 3200MHz',
      'Storage': '512GB NVMe M.2 SSD'
    }
  },
  {
    id: 'novatech-studex-air',
    name: 'NovaTech Studex Air',
    brand: 'NovaTech',
    category: 'Student',
    cpu: 'Core i5 / Ryzen 5',
    gpu: 'Intel Iris Xe',
    ram: '16GB',
    storage: '512GB',
    price: 749,
    originalPrice: 849,
    badge: 'Sale',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_4z3-q86-suzgfUEktVuVNMvt4aDlXbxK4GPd3PmMpkeUI4-KDjL4x8VkX74jmi3nODjy7N9v-wCppeg0clh1SC2AA4xMw0kFgLMOQ8pUi-FIRCEWuBHEQLpAwasRqDItWyE6u_-s58m7SrmVUbR8eRr6Dhaj2nBPSrVJ0HfNTenZrML27A0CJO_2hAmNTERR3BZmEQDy5px9xykQUrMKGOWp9WZl6QrvwUW9_FTYoyL3UP9_sGeYUjXy0OWyRSUSaWRS4DRT_6OH',
    specs: {
      'Processor': 'Intel Core i5-1335U (10-Core, up to 4.6GHz)',
      'Graphics': 'Intel® Iris® Xe',
      'Display': '14" FHD+ Touch screen Display, 100% sRGB',
      'Battery & Power': 'All-day 14-hour Battery, 65W USB-C',
      'Memory': '16GB LPDDR5 4800MHz',
      'Storage': '512GB NVMe M.2 SSD'
    }
  },
  {
    id: 'titan-xseries-pro',
    name: 'Titan X-Series Pro',
    brand: 'Titan',
    category: 'Gaming',
    cpu: 'Core i9 / Ryzen 9',
    gpu: 'RTX 4090 16GB',
    ram: '64GB',
    storage: '2TB',
    price: 3499,
    badge: 'New Release',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA27Cvgg71xCQi_MsnCIlIcPQqFUOaQKQ_i4yYwkaTMXDrjG6URYlcAZoNku-xA3dzzjPeEtAjhkbwgwAsMZGUFZiA-50iTizNSG6Qpa2Xh3rfxoSK8fPjTh_l3mzLDzX8YWn-MNz22fW0912bWkmD8aCiwKeAWtM9BMA0RxSDnoBYWS5frKDzz-WN6MGL6SSoWordagDmGRFtxES8Aa49E8Tva-qcT9jjXRWNb6pyKtMmhykxUjzuT-d64cnx7AMEQ2_lgwQeLdGHH',
    gallery: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClinHpmfKF7fgG2KeBi_iVg9JhS9hjcTpjXKev3a3KZr0j5ZjK1j62DLOyv_6wopWE9UaUPqTpf97PZr2cC8Zz_kmjmf3WsmUVQs6usU6gulHowU_HIPoY_GtQuphrvr9pIGmcXPKkhpqI-Vsa0paggv4ufr_nJSrbU4yyteYjq8YWN7vW80laKIQLyqTYB9GtyEgvGEvLQ4vpDoWRurQWTVwTHXYMeq4AlSFuV8xtV2kxj8CLqViz0C-qpSMJUkCEO_TvzXzaOxZj',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDIRdjIy8-lcasLaoVRFLu5vVDZxvmtDZR34IAl1FqoBn_PFWIrKHvA9BDeT_Vkab-M4HPut8hMnEndA9RHbAjokX9LUMLDWlGjMkhwxtV9oGTpJc6weZQKMDzFOUU9wvU255jPdB28vbdVWDAIP3jWs9NdaVW_iU3dlIst21diVX2brm6naaeS9tte2-qGgr7---PcY1Xc-SMTQ_53JIUqxebbUFIuJsH1UBVE9F8KRoTES7nY94tLBNnMcYY1-2jTA7oRhRaTxPUk',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDdBRgpcntTSCaPR-PCTjTqxsYD4f0uMHKXRXcV__eMqc6ThfsHx4KMt7XW94MImHfoouJN1b1frASbH036NDfjNbxxHqbc-k0hrglrCnaCWFszneFKfbsPB0oC2VOhPkSYbDCZ7b7Qe4-ZaZUX8V4INXfGF6qzgEdtrwHOamsJOOP_PHZ89faeDZVZQjbJe6sEs6td2l_-HQl9GSlwmkkVJZA81_4SJsGV4jDbIjzVMmrsbQN4b9necnmvc3ZVu4vjUe8R4w5sC_9T',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuATW-stUuitueK0luAun1Y5vj4rgGSd4GQ5MHPjRJZ1nJKO_rpkRropya2nFjeskxdkY0JV035N-WyIAnErZftMq7lKhXkDcja-a9-j97etYQHaacUmGSDHeoKMAHnvOf1mdys1yGqW8I07tNGZIMD7ZLKE20R_rwtjVE2FA5YAutUzOzC3jf8xATJ5KnSttLSal198Ku1YzQk7d4VE0rfgWUP_krT0RNXKKawzej03UCW4_GumC-cl2Ns4xX3V9OCFsPgHfVgFPNxl'
    ],
    description: '16" QHD+ 240Hz, RTX 4090, Intel Core i9-13980HX. Pure gaming domination without compromise. The Titan X-Series combines desktop-class components with a specialized vapor chamber thermal frame.',
    specs: {
      'Processor': 'Intel® Core™ i9-13980HX (24-Core, 36MB L3 Cache, up to 5.6GHz)',
      'Graphics': 'NVIDIA® GeForce RTX™ 4090 16GB GDDR6 (175W TGP)',
      'Display': '16" QHD+ (2560 x 1600) 240Hz, 3ms, 100% DCI-P3, G-SYNC',
      'Memory': '64GB (2x32GB) DDR5 5600MHz (Selected)',
      'Storage': '2TB PCIe 4.0 NVMe M.2 SSD (Selected)',
      'Battery & Power': '99.9Whr Battery, 330W GaN Adapter',
      'Dimensions & Weight': '354 x 264 x 22.6 mm, 2.6 kg (5.73 lbs)',
      'Ports': '2x Thunderbolt 4, 2x USB-A 3.2 Gen 2, HDMI 2.1, 2.5G LAN, Audio Jack'
    }
  }
];

export const ACCESSORY_COVERS: Record<string, string> = {
  'acoustic-shield-anc': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiQhuakyW1kPhAxXCR_6PwtaYkLNMxDcpnwhYNm4pw-EkVm78FPPi-RtWLlj0iDVsvtZNQiXh8NlnlS1Y9onN_U2bB6Tu1JR_PH8j2upOymooZ6rGLtasYFqgfVZLtyCRhcXaOE51qftldFQ4Upf1nuko6128kbHguGhinm_t9hlvTELxzR98k5tI2XaaPuq7_q5BImST9oV1vU-9fmy2JB4qU3aIiGbAGm9AzqmsMiU12IE_TwWyuSlLzVQ2hArLYUg7NWQWlS40S'
};
