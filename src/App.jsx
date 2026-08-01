import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Phone, 
  MapPin, 
  Mail, 
  Star, 
  Clock,
  ChevronLeft, 
  ChevronRight, 
  Send, 
  Sun, 
  Moon, 
  Menu, 
  X,
  ArrowRight,
  CheckCircle,
  Play,
  Instagram,
  Facebook,
  Youtube,
  MessageSquare,
  ShoppingBag,
  Gift,
  Sparkles,
  Award,
  Camera,
  ExternalLink,
  Timer,
  Coffee,
  Gamepad2,
  Scissors,
  Zap,
  PartyPopper,
  PawPrint,
  Fish,
  Bird,
  Dog,
  Cat,
  Bone,
  Home,
  Users,
  Shield,
  Truck,
  Smile
} from 'lucide-react';

const PetStore = () => {
  const [activeSection, setActiveSection] = useState('inicio');
  const [darkMode, setDarkMode] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(0);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [currentTip, setCurrentTip] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    petType: '',
    message: ''
  });
  const [showModal, setShowModal] = useState(false);
  const [errors, setErrors] = useState({});
  const [pawPrints, setPawPrints] = useState([]);

  const typingText = "Amor, Cuidado y Diversión | Mejores Amigos Felices | Productos Premium | Momentos de Alegría";
  const [displayedText, setDisplayedText] = useState("");

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('darkMode');
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    let i = 0;
    let interval;
    let timeout;

    const startTyping = () => {
      interval = setInterval(() => {
        setDisplayedText(typingText.slice(0, i));
        i++;
        if (i > typingText.length) {
          clearInterval(interval);
          timeout = setTimeout(() => {
            i = 0;
            setDisplayedText("");
            startTyping();
          }, 3500);
        }
      }, 80);
    };

    startTyping();
    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'categorias', 'productos', 'tips', 'testimonios', 'equipo', 'contacto'];
      const scrollPosition = window.scrollY + 100;

      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Animated paw prints effect
  useEffect(() => {
    const generatePawPrint = () => {
      const id = Date.now();
      const newPawPrint = {
        id,
        x: Math.random() * window.innerWidth,
        y: window.innerHeight + 50,
        rotation: Math.random() * 360,
        scale: 0.3 + Math.random() * 0.4,
        color: ['text-pink-400', 'text-purple-400', 'text-blue-400', 'text-green-400'][Math.floor(Math.random() * 4)]
      };
      
      setPawPrints(prev => [...prev, newPawPrint]);
      
      setTimeout(() => {
        setPawPrints(prev => prev.filter(paw => paw.id !== id));
      }, 15000);
    };

    const interval = setInterval(generatePawPrint, 3000);
    return () => clearInterval(interval);
  }, []);

  // Auto sliders
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProduct((prev) => (prev + 1) % featuredProducts.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTip((prev) => (prev + 1) % petTips.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    return /^[+]?[\d\s\-()]{10,}$/.test(phone);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!formData.name.trim()) newErrors.name = "El nombre es obligatorio";
    if (!formData.email.trim()) newErrors.email = "El correo es obligatorio";
    else if (!validateEmail(formData.email)) newErrors.email = "Correo inválido";
    if (!formData.phone.trim()) newErrors.phone = "El teléfono es obligatorio";
    else if (!validatePhone(formData.phone)) newErrors.phone = "Teléfono inválido";
    if (!formData.petType) newErrors.petType = "Selecciona el tipo de mascota";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setShowModal(true);
      setFormData({ name: '', email: '', phone: '', petType: '', message: '' });
      setTimeout(() => setShowModal(false), 4000);
    }
  };

  const categories = [
    {
      name: "Alimentos",
      description: "Nutrición premium para todas las edades",
      icon: <Coffee className="w-8 h-8" />,
      color: "from-orange-400 to-red-500",
      hoverColor: "hover:from-orange-500 hover:to-red-600",
      bgPattern: "bg-orange-100 dark:bg-orange-900/20"
    },
    {
      name: "Juguetes",
      description: "Diversión y entretenimiento garantizado",
      icon: <Gamepad2 className="w-8 h-8" />,
      color: "from-purple-400 to-pink-500",
      hoverColor: "hover:from-purple-500 hover:to-pink-600",
      bgPattern: "bg-purple-100 dark:bg-purple-900/20"
    },
    {
      name: "Accesorios",
      description: "Estilo y comodidad para tu mascota",
      icon: <Heart className="w-8 h-8" />,
      color: "from-blue-400 to-cyan-500",
      hoverColor: "hover:from-blue-500 hover:to-cyan-600",
      bgPattern: "bg-blue-100 dark:bg-blue-900/20"
    },
    {
      name: "Higiene",
      description: "Cuidado y salud en primer lugar",
      icon: <Sparkles className="w-8 h-8" />,
      color: "from-green-400 to-teal-500",
      hoverColor: "hover:from-green-500 hover:to-teal-600",
      bgPattern: "bg-green-100 dark:bg-green-900/20"
    }
  ];

  const featuredProducts = [
    {
      name: "Alimento Premium Perros Adultos",
      description: "Nutrición completa con ingredientes naturales para perros de 1-7 años",
      price: "$45.900",
      originalPrice: "$52.000",
      category: "alimentos",
      image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=600&h=400&fit=crop&crop=center",
      rating: 4.9,
      discount: "12% OFF",
      petType: "perro"
    },
    {
      name: "Pelota Interactiva LED",
      description: "Juguete inteligente que se mueve solo, perfecto para gatos activos",
      price: "$28.500",
      originalPrice: "$35.000",
      category: "juguetes",
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=400&fit=crop&crop=center",
      rating: 4.8,
      discount: "19% OFF",
      petType: "gato"
    },
    {
      name: "Collar Ajustable con GPS",
      description: "Tecnología de seguimiento y diseño elegante para la seguridad",
      price: "$89.900",
      originalPrice: "$110.000",
      category: "accesorios",
      image: "https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=600&h=400&fit=crop&crop=center",
      rating: 4.7,
      discount: "18% OFF",
      petType: "perro"
    },
    {
      name: "Kit Cepillado Premium",
      description: "Set completo para el cuidado del pelaje con cerdas naturales",
      price: "$32.000",
      originalPrice: "$40.000",
      category: "higiene",
      image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=400&fit=crop&crop=center",
      rating: 4.9,
      discount: "20% OFF",
      petType: "ambos"
    },
    {
      name: "Acuario Completo 40L",
      description: "Sistema completo con filtro, iluminación LED y decoración",
      price: "$156.000",
      originalPrice: "$180.000",
      category: "accesorios",
      image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&h=400&fit=crop&crop=center",
      rating: 4.6,
      discount: "13% OFF",
      petType: "peces"
    },
    {
      name: "Snacks Naturales Mix",
      description: "Premios saludables sin conservantes artificiales, ideal para entrenamientos",
      price: "$18.900",
      originalPrice: "$22.000",
      category: "alimentos",
      image: "https://images.unsplash.com/photo-1552944150-6dd1180e5999?w=600&h=400&fit=crop&crop=center",
      rating: 5.0,
      discount: "14% OFF",
      petType: "ambos"
    }
  ];

  const petTips = [
    {
      title: "Hidratación Perfecta",
      description: "Asegúrate de que tu mascota tenga agua fresca disponible las 24 horas",
      icon: <Coffee className="w-6 h-6" />,
      color: "from-blue-400 to-cyan-500",
      category: "cuidados"
    },
    {
      title: "Ejercicio Diario",
      description: "30 minutos de actividad física mejoran significativamente su bienestar",
      icon: <Gamepad2 className="w-6 h-6" />,
      color: "from-green-400 to-teal-500",
      category: "salud"
    },
    {
      title: "Revisiones Veterinarias",
      description: "Visitas regulares cada 6 meses previenen problemas de salud mayores",
      icon: <Shield className="w-6 h-6" />,
      color: "from-purple-400 to-pink-500",
      category: "salud"
    },
    {
      title: "Socialización Temprana",
      description: "Exponer a tu cachorro a diferentes situaciones desarrolla su confianza",
      icon: <Users className="w-6 h-6" />,
      color: "from-orange-400 to-red-500",
      category: "comportamiento"
    },
    {
      title: "Alimentación Balanceada",
      description: "Una dieta equilibrada es la base de una vida larga y saludable",
      icon: <Award className="w-6 h-6" />,
      color: "from-yellow-400 to-orange-500",
      category: "nutrición"
    }
  ];

  const testimonials = [
    {
      name: "María González",
      petName: "Luna",
      petType: "Golden Retriever",
      rating: 5,
      text: "Los productos son de excelente calidad y mi Luna está más feliz que nunca. El servicio al cliente es increíble.",
      image: "https://images.unsplash.com/photo-1494790108755-2616c9e3b6be?w=80&h=80&fit=crop&crop=face",
      petImage: "https://images.unsplash.com/photo-1552053831-71594a27632d?w=80&h=80&fit=crop&crop=center"
    },
    {
      name: "Carlos Rodríguez",
      petName: "Milo",
      petType: "Gato Persa",
      rating: 5,
      text: "Encontré todo lo que necesitaba para Milo. Los precios son justos y la entrega súper rápida. ¡Recomendadísimo!",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face",
      petImage: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=80&h=80&fit=crop&crop=center"
    },
    {
      name: "Ana Martínez",
      petName: "Rocky y Bella",
      petType: "Bulldogs Franceses",
      rating: 5,
      text: "PawPlanet se ha convertido en mi tienda favorita. Mis dos bulldogs adoran todos los juguetes que compramos aquí.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face",
      petImage: "https://images.unsplash.com/photo-1583336663277-620dc1996580?w=80&h=80&fit=crop&crop=center"
    }
  ];

  const teamMembers = [
    {
      name: "Dr. Sofia Herrera",
      role: "Veterinaria y Fundadora",
      experience: "12 años cuidando mascotas",
      petName: "Max",
      petType: "Border Collie",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
      petImage: "https://images.unsplash.com/photo-1551717743-49959800b1f6?w=80&h=80&fit=crop&crop=center"
    },
    {
      name: "Miguel Torres",
      role: "Especialista en Nutrición",
      experience: "8 años en alimentación animal",
      petName: "Coco",
      petType: "Gato Siamés",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      petImage: "https://images.unsplash.com/photo-1618826411640-d6df44dd3f7a?w=80&h=80&fit=crop&crop=center"
    },
    {
      name: "Laura Sánchez",
      role: "Experta en Comportamiento",
      experience: "10 años entrenando mascotas",
      petName: "Nala",
      petType: "Husky Siberiano",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&h=300&fit=crop&crop=face",
      petImage: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=80&h=80&fit=crop&crop=center"
    }
  ];

  const petTypes = [
    "Perro", "Gato", "Pájaro", "Pez", "Hámster", "Conejo", "Reptil", "Otro"
  ];

  const filteredProducts = selectedCategory === 'todos' 
    ? featuredProducts 
    : featuredProducts.filter(product => product.category === selectedCategory);

  // SVG Paw Print Component
  const PawPrint = ({ className, style }) => (
    <svg className={className} style={style} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C10.9 2 10 2.9 10 4C10 5.1 10.9 6 12 6C13.1 6 14 5.1 14 4C14 2.9 13.1 2 12 2ZM21 9C20.4 8.4 19.6 8 18.8 8C17.7 8 16.8 8.7 16.5 9.6C16.1 10.8 16.8 11.9 17.9 12.3C19.1 12.7 20.2 12 20.6 10.9C20.9 9.7 21.4 8.6 21 9ZM3 9C2.6 8.6 3.1 9.7 3.4 10.9C3.8 12 4.9 12.7 6.1 12.3C7.2 11.9 7.9 10.8 7.5 9.6C7.2 8.7 6.3 8 5.2 8C4.4 8 3.6 8.4 3 9ZM9 12C8.4 11.4 7.6 11 6.8 11C5.7 11 4.8 11.7 4.5 12.6C4.1 13.8 4.8 14.9 5.9 15.3C7.1 15.7 8.2 15 8.6 13.9C8.9 12.7 9.4 11.6 9 12ZM15 12C14.6 11.6 15.1 12.7 15.4 13.9C15.8 15 16.9 15.7 18.1 15.3C19.2 14.9 19.9 13.8 19.5 12.6C19.2 11.7 18.3 11 17.2 11C16.4 11 15.6 11.4 15 12ZM12 14C10.9 14 10 14.9 10 16C10 17.1 10.9 18 12 18C13.1 18 14 17.1 14 16C14 14.9 13.1 14 12 14Z"/>
    </svg>
  );

  return (
    <div className={`min-h-screen transition-all duration-300 relative overflow-hidden ${darkMode ? 'dark bg-gray-900' : 'bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-50'}`}>
      {/* Animated floating paw prints */}
      {pawPrints.map((paw) => (
        <PawPrint
          key={paw.id}
          className={`fixed w-6 h-6 ${paw.color} opacity-30 z-0 pointer-events-none`}
          style={{
            left: `${paw.x}px`,
            transform: `rotate(${paw.rotation}deg) scale(${paw.scale})`,
            animation: 'float-up 15s linear forwards'
          }}
        />
      ))}

      {/* CSS Animation for floating paw prints */}
      <style jsx>{`
        @keyframes float-up {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }
        
        @keyframes wiggle {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(5deg); }
          75% { transform: rotate(-5deg); }
        }
        
        .wiggle-animation {
          animation: wiggle 0.5s ease-in-out;
        }
      `}</style>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md transition-all duration-300 ${
        darkMode ? 'bg-gray-900/95 border-gray-800' : 'bg-white/95 border-pink-200'
      } border-b`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center shadow-lg transition-all duration-300 hover:scale-110 ${
                darkMode 
                  ? 'bg-gradient-to-r from-pink-600 to-purple-600' 
                  : 'bg-gradient-to-r from-pink-500 to-purple-500'
              }`}>
                <PawPrint className="w-7 h-7 text-white" />
              </div>
              <div>
                <span className={`text-2xl font-bold transition-colors ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  PawPlanet
                </span>
                <p className={`text-xs transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Tu Tienda Favorita
                </p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {['inicio', 'categorias', 'productos', 'tips', 'testimonios', 'equipo', 'contacto'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`text-sm font-medium transition-colors capitalize hover:scale-105 transform duration-200 ${
                    activeSection === section
                      ? (darkMode ? 'text-pink-400' : 'text-pink-600')
                      : (darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900')
                  }`}
                >
                  {section === 'categorias' ? 'categorías' : section}
                </button>
              ))}
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                  darkMode 
                    ? 'bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700' 
                    : 'bg-pink-100 text-pink-600 hover:text-pink-900 hover:bg-pink-200'
                }`}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`lg:hidden p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                  darkMode 
                    ? 'bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700' 
                    : 'bg-pink-100 text-pink-600 hover:text-pink-900 hover:bg-pink-200'
                }`}
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className={`lg:hidden py-4 border-t transition-colors ${
              darkMode ? 'border-gray-800' : 'border-pink-200'
            }`}>
              <div className="flex flex-col space-y-4">
                {['inicio', 'categorias', 'productos', 'tips', 'testimonios', 'equipo', 'contacto'].map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollToSection(section)}
                    className={`text-left text-sm font-medium transition-colors capitalize ${
                      activeSection === section
                        ? (darkMode ? 'text-pink-400' : 'text-pink-600')
                        : (darkMode ? 'text-gray-300 hover:text-white' : 'text-gray-600 hover:text-gray-900')
                    }`}
                  >
                    {section === 'categorias' ? 'categorías' : section}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="inicio" className={`pt-20 pb-16 relative transition-colors ${
        darkMode ? 'bg-gradient-to-br from-gray-900 via-purple-900 to-pink-900' : 'bg-gradient-to-br from-pink-50 via-purple-50 to-indigo-100'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-12">
            {/* Left Content */}
            <div className="text-center lg:text-left relative z-10">
              <div className="mb-8">
                <div className="flex items-center justify-center lg:justify-start space-x-2 mb-4">
                  <PawPrint className={`w-8 h-8 ${darkMode ? 'text-pink-400' : 'text-pink-600'} animate-bounce`} />
                  <span className={`text-lg font-medium ${darkMode ? 'text-pink-400' : 'text-pink-600'}`}>
                    ¡Bienvenido a PawPlanet!
                  </span>
                  <PawPrint className={`w-8 h-8 ${darkMode ? 'text-purple-400' : 'text-purple-600'} animate-bounce delay-150`} />
                </div>
                
                <h1 className={`text-6xl lg:text-7xl font-bold mb-6 transition-colors ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  <span className="block">Tu</span>
                  <span className="block bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
                    PawPlanet
                  </span>
                </h1>
                <p className={`text-2xl lg:text-3xl mb-6 font-light transition-colors ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Amor, Cuidado y Diversión para tus Mejores Amigos
                </p>
                <p className={`text-lg mb-8 max-w-2xl transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Descubre el mundo más completo de productos premium para mascotas. 
                  Desde alimentación natural hasta juguetes interactivos, tenemos todo 
                  para hacer felices a tus compañeros peludos, emplumados y acuáticos.
                </p>
                
                <div className="h-12 flex items-center justify-center lg:justify-start mb-8">
                  <p className={`text-lg font-light italic transition-colors ${
                    darkMode ? 'text-pink-400' : 'text-pink-600'
                  }`}>
                    {displayedText}<span className="animate-pulse">|</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
                <button
                  onClick={() => scrollToSection('productos')}
                  className="group px-8 py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-full hover:from-pink-700 hover:to-purple-700 transform hover:scale-105 transition-all duration-300 shadow-lg flex items-center space-x-2"
                >
                  <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>Explora Nuestra Tienda</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => scrollToSection('categorias')}
                  className={`px-8 py-4 font-semibold rounded-full transition-all duration-300 border-2 hover:scale-105 ${
                    darkMode 
                      ? 'border-gray-600 text-gray-300 hover:bg-gray-800 hover:text-white hover:border-gray-500' 
                      : 'border-pink-300 text-pink-700 hover:bg-pink-100 hover:text-pink-900 hover:border-pink-400'
                  }`}
                >
                  Ver Categorías
                </button>
              </div>
            </div>

            {/* Right Content - Hero Illustration */}
            <div className="relative">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl group">
                <img
                  src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=800&fit=crop&crop=center"
                  alt="Mascotas felices"
                  className="w-full h-96 lg:h-[600px] object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/30 via-transparent to-purple-500/30"></div>
                
                {/* Floating animated elements */}
                <div className="absolute top-6 right-6">
                  <div className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center animate-bounce shadow-lg">
                    <Heart className="w-8 h-8 text-pink-500 animate-pulse" />
                  </div>
                </div>
                
                <div className="absolute top-20 left-6">
                  <div className="w-12 h-12 bg-purple-500/90 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse shadow-lg">
                    <Bone className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="absolute bottom-8 left-8 right-8 text-center">
                  <h3 className="text-2xl font-bold text-white mb-2">+10,000 Mascotas Felices</h3>
                  <p className="text-white/90 mb-4">Productos premium desde 2020</p>
                  <div className="flex items-center justify-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                      <span className="text-white font-semibold">4.9</span>
                    </div>
                    <span className="text-white/90">+5,000 reseñas</span>
                  </div>
                </div>
              </div>

              {/* Floating Stats */}
              <div className="absolute -top-6 -right-6 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl animate-bounce">
                <div className="text-center">
                  <div className="text-2xl font-bold text-pink-600 dark:text-pink-400">500+</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Productos</div>
                </div>
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-xl animate-pulse">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">24h</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Envío Express</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categorias" className={`py-20 transition-colors ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <PawPrint className={`w-6 h-6 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
              <h2 className={`text-4xl lg:text-5xl font-bold transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Categorías Principales
              </h2>
              <PawPrint className={`w-6 h-6 ${darkMode ? 'text-purple-400' : 'text-purple-600'}`} />
            </div>
            <p className={`text-xl max-w-3xl mx-auto transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Todo lo que necesitas para el bienestar y felicidad de tus mascotas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className={`group relative p-8 rounded-3xl transition-all duration-500 hover:transform hover:scale-105 hover:rotate-2 cursor-pointer ${
                  category.bgPattern
                } ${
                  darkMode ? 'hover:bg-gray-700' : 'hover:bg-white shadow-lg hover:shadow-2xl'
                }`}
              >
                <div className="text-center">
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-3xl flex items-center justify-center bg-gradient-to-r ${category.color} ${category.hoverColor} text-white shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                    {category.icon}
                  </div>
                  <h3 className={`text-2xl font-bold mb-3 transition-colors group-hover:scale-105 ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {category.name}
                  </h3>
                  <p className={`leading-relaxed transition-colors ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {category.description}
                  </p>

                  <button 
                    onClick={() => scrollToSection('productos')}
                    className={`mt-6 px-6 py-3 font-semibold rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-lg opacity-0 group-hover:opacity-100 bg-gradient-to-r ${category.color} text-white hover:shadow-xl`}
                  >
                    Ver Productos
                  </button>
                </div>

                {/* Decorative elements */}
                <div className={`absolute top-4 right-4 w-8 h-8 rounded-full bg-gradient-to-r ${category.color} opacity-20 group-hover:opacity-40 transition-opacity`}></div>
                <div className={`absolute bottom-4 left-4 w-6 h-6 rounded-full bg-gradient-to-r ${category.color} opacity-10 group-hover:opacity-30 transition-opacity`}></div>
              </div>
            ))}
          </div>

          {/* Special Features */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className={`text-center p-6 rounded-2xl transition-colors ${
              darkMode ? 'bg-gray-700' : 'bg-gradient-to-br from-pink-100 to-purple-100'
            }`}>
              <Truck className={`w-12 h-12 mx-auto mb-4 ${darkMode ? 'text-pink-400' : 'text-pink-600'} animate-bounce`} />
              <h4 className={`text-xl font-bold mb-2 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Envío Express 24h
              </h4>
              <p className={`transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Tu mascota no puede esperar, ¡nosotros tampoco!
              </p>
            </div>

            <div className={`text-center p-6 rounded-2xl transition-colors ${
              darkMode ? 'bg-gray-700' : 'bg-gradient-to-br from-purple-100 to-indigo-100'
            }`}>
              <Shield className={`w-12 h-12 mx-auto mb-4 ${darkMode ? 'text-purple-400' : 'text-purple-600'} animate-pulse`} />
              <h4 className={`text-xl font-bold mb-2 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Garantía Total
              </h4>
              <p className={`transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                100% satisfacción o devolución del dinero
              </p>
            </div>

            <div className={`text-center p-6 rounded-2xl transition-colors ${
              darkMode ? 'bg-gray-700' : 'bg-gradient-to-br from-indigo-100 to-blue-100'
            }`}>
              <Heart className={`w-12 h-12 mx-auto mb-4 ${darkMode ? 'text-blue-400' : 'text-blue-600'} animate-pulse`} />
              <h4 className={`text-xl font-bold mb-2 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Asesoría Experta
              </h4>
              <p className={`transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Veterinarios y especialistas a tu servicio
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="productos" className={`py-20 transition-colors ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 to-pink-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl lg:text-5xl font-bold mb-4 transition-colors ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Productos Destacados
            </h2>
            <p className={`text-xl max-w-3xl mx-auto transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Los favoritos de nuestros clientes peludos y sus familias humanas
            </p>
          </div>

          {/* Featured Product Carousel */}
          <div className="relative max-w-6xl mx-auto mb-16">
            <div className="overflow-hidden rounded-3xl shadow-2xl">
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentProduct * 100}%)` }}
              >
                {featuredProducts.map((product, index) => (
                  <div key={index} className="w-full flex-shrink-0 relative group">
                    <div className="grid grid-cols-1 lg:grid-cols-2 h-96 lg:h-80">
                      {/* Image */}
                      <div className="relative overflow-hidden">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {/* Sparkle effect */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                        
                        {/* Discount badge */}
                        <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full font-bold shadow-lg animate-pulse">
                          {product.discount}
                        </div>

                        {/* Pet type badge */}
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2">
                          {product.petType === 'perro' && <Dog className="w-5 h-5 text-orange-600" />}
                          {product.petType === 'gato' && <Cat className="w-5 h-5 text-purple-600" />}
                          {product.petType === 'peces' && <Fish className="w-5 h-5 text-blue-600" />}
                          {product.petType === 'ambos' && <Heart className="w-5 h-5 text-pink-600" />}
                        </div>
                      </div>
                      
                      {/* Content */}
                      <div className={`p-8 flex flex-col justify-center transition-colors ${
                        darkMode ? 'bg-gray-800' : 'bg-white'
                      }`}>
                        <div className="flex items-center space-x-2 mb-4">
                          <Star className="w-5 h-5 text-yellow-400 fill-current" />
                          <span className={`text-sm font-semibold transition-colors ${
                            darkMode ? 'text-yellow-400' : 'text-yellow-600'
                          }`}>
                            {product.rating}
                          </span>
                          <span className={`text-sm transition-colors ${
                            darkMode ? 'text-gray-400' : 'text-gray-500'
                          }`}>
                            (2,847 reseñas)
                          </span>
                        </div>
                        
                        <h3 className={`text-3xl font-bold mb-4 transition-colors ${
                          darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {product.name}
                        </h3>
                        <p className={`text-lg mb-6 leading-relaxed transition-colors ${
                          darkMode ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                          {product.description}
                        </p>
                        
                        <div className="flex items-center space-x-4 mb-6">
                          <span className={`text-4xl font-bold transition-colors ${
                            darkMode ? 'text-pink-400' : 'text-pink-600'
                          }`}>
                            {product.price}
                          </span>
                          <span className={`text-lg line-through transition-colors ${
                            darkMode ? 'text-gray-500' : 'text-gray-400'
                          }`}>
                            {product.originalPrice}
                          </span>
                        </div>

                        <button 
                          onClick={() => scrollToSection('contacto')}
                          className="group bg-gradient-to-r from-pink-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-semibold hover:from-pink-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center space-x-2"
                        >
                          <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                          <span>Agregar al Carrito</span>
                          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentProduct((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white text-gray-900 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrentProduct((prev) => (prev + 1) % featuredProducts.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white text-gray-900 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-3">
              {featuredProducts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentProduct(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    currentProduct === index 
                      ? 'bg-pink-600 scale-125' 
                      : darkMode ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.slice(0, 6).map((product, index) => (
              <div
                key={index}
                className={`group relative overflow-hidden rounded-3xl shadow-lg transition-all duration-500 hover:transform hover:scale-105 hover:rotate-1 ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Shine effect */}
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                  
                  {/* Discount badge */}
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                    {product.discount}
                  </div>

                  {/* Rating badge */}
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm rounded-full px-3 py-1 flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-semibold text-gray-900">{product.rating}</span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className={`text-xl font-bold mb-2 transition-colors ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {product.name}
                  </h3>
                  <p className={`text-sm mb-4 transition-colors ${
                    darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {product.description.substring(0, 80)}...
                  </p>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-2">
                      <span className={`text-2xl font-bold transition-colors ${
                        darkMode ? 'text-pink-400' : 'text-pink-600'
                      }`}>
                        {product.price}
                      </span>
                      <span className={`text-sm line-through transition-colors ${
                        darkMode ? 'text-gray-500' : 'text-gray-400'
                      }`}>
                        {product.originalPrice}
                      </span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {product.petType === 'perro' && <Dog className="w-5 h-5 text-orange-600" />}
                      {product.petType === 'gato' && <Cat className="w-5 h-5 text-purple-600" />}
                      {product.petType === 'peces' && <Fish className="w-5 h-5 text-blue-600" />}
                      {product.petType === 'ambos' && <Heart className="w-5 h-5 text-pink-600" />}
                    </div>
                  </div>

                  <button 
                    onClick={() => scrollToSection('contacto')}
                    className="w-full py-3 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-pink-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg opacity-0 group-hover:opacity-100"
                  >
                    Agregar al Carrito
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pet Tips Section */}
      <section id="tips" className={`py-20 transition-colors ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Sparkles className={`w-6 h-6 ${darkMode ? 'text-pink-400' : 'text-pink-600'} animate-pulse`} />
              <h2 className={`text-4xl lg:text-5xl font-bold transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Tips y Cuidados
              </h2>
              <Sparkles className={`w-6 h-6 ${darkMode ? 'text-purple-400' : 'text-purple-600'} animate-pulse delay-150`} />
            </div>
            <p className={`text-xl max-w-3xl mx-auto transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Consejos expertos para mantener a tus mascotas saludables y felices
            </p>
          </div>

          {/* Featured Tip Carousel */}
          <div className="relative max-w-4xl mx-auto mb-16">
            <div className={`overflow-hidden rounded-3xl shadow-2xl transition-colors ${
              darkMode ? 'bg-gray-700' : 'bg-white'
            }`}>
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentTip * 100}%)` }}
              >
                {petTips.map((tip, index) => (
                  <div key={index} className="w-full flex-shrink-0 p-12 text-center">
                    <div className={`w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-r ${tip.color} text-white shadow-lg animate-bounce`}>
                      {tip.icon}
                    </div>
                    <h3 className={`text-3xl font-bold mb-4 transition-colors ${
                      darkMode ? 'text-white' : 'text-gray-900'
                    }`}>
                      {tip.title}
                    </h3>
                    <p className={`text-xl leading-relaxed max-w-2xl mx-auto transition-colors ${
                      darkMode ? 'text-gray-300' : 'text-gray-600'
                    }`}>
                      {tip.description}
                    </p>
                    <div className="mt-6">
                      <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold bg-gradient-to-r ${tip.color} text-white`}>
                        {tip.category}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center mt-8 space-x-3">
              {petTips.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTip(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    currentTip === index 
                      ? 'bg-pink-600 scale-125' 
                      : darkMode ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Tips Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {petTips.map((tip, index) => (
              <div
                key={index}
                className={`group p-8 rounded-3xl transition-all duration-500 hover:transform hover:scale-105 cursor-pointer ${
                  darkMode 
                    ? 'bg-gray-700 hover:bg-gray-600' 
                    : 'bg-gradient-to-br from-pink-50 to-purple-50 hover:from-pink-100 hover:to-purple-100'
                } shadow-lg hover:shadow-2xl`}
              >
                <div className={`w-16 h-16 mb-6 rounded-2xl flex items-center justify-center bg-gradient-to-r ${tip.color} text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  {tip.icon}
                </div>
                <h3 className={`text-xl font-bold mb-3 transition-colors ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {tip.title}
                </h3>
                <p className={`leading-relaxed transition-colors ${
                  darkMode ? 'text-gray-300' : 'text-gray-600'
                }`}>
                  {tip.description}
                </p>
                <div className="mt-4">
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold transition-colors ${
                    darkMode 
                      ? 'bg-gray-600 text-gray-300' 
                      : 'bg-white text-gray-700'
                  }`}>
                    {tip.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonios" className={`py-20 transition-colors ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-pink-50 to-purple-50'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl lg:text-5xl font-bold mb-4 transition-colors ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Testimonios
            </h2>
            <p className={`text-xl max-w-3xl mx-auto transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Miles de mascotas felices y familias satisfechas nos respaldan
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className={`overflow-hidden rounded-3xl shadow-2xl transition-colors ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            }`}>
              <div 
                className="flex transition-transform duration-700 ease-in-out"
                style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
              >
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="w-full flex-shrink-0 p-12">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                      <div className="text-center">
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-pink-400 shadow-lg"
                        />
                        <h4 className={`text-xl font-bold transition-colors ${
                          darkMode ? 'text-white' : 'text-gray-900'
                        }`}>
                          {testimonial.name}
                        </h4>
                        <p className={`text-sm transition-colors ${
                          darkMode ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          Humano de {testimonial.petName}
                        </p>
                      </div>
                      
                      <div className="md:col-span-2">
                        <div className="flex items-center mb-4">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-6 h-6 text-yellow-400 fill-current animate-pulse" style={{animationDelay: `${i * 100}ms`}} />
                          ))}
                        </div>
                        <blockquote className={`text-xl leading-relaxed italic mb-4 transition-colors ${
                          darkMode ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                          "{testimonial.text}"
                        </blockquote>
                        <div className="flex items-center space-x-4">
                          <img
                            src={testimonial.petImage}
                            alt={testimonial.petName}
                            className="w-12 h-12 rounded-full object-cover border-2 border-purple-400"
                          />
                          <div>
                            <p className={`font-semibold transition-colors ${
                              darkMode ? 'text-pink-400' : 'text-pink-600'
                            }`}>
                              {testimonial.petName}
                            </p>
                            <p className={`text-sm transition-colors ${
                              darkMode ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                              {testimonial.petType}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-pink-600 hover:bg-pink-700 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-pink-600 hover:bg-pink-700 text-white rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-4 h-4 rounded-full transition-all duration-300 ${
                    currentTestimonial === index 
                      ? 'bg-pink-600 scale-125' 
                      : darkMode ? 'bg-gray-600 hover:bg-gray-500' : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="equipo" className={`py-20 transition-colors ${
        darkMode ? 'bg-gray-800' : 'bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl lg:text-5xl font-bold mb-4 transition-colors ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Nuestro Equipo y Comunidad
            </h2>
            <p className={`text-xl max-w-3xl mx-auto transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              Expertos apasionados por el bienestar animal, cada uno con su compañero fiel
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className={`group text-center p-8 rounded-3xl transition-all duration-500 hover:transform hover:scale-105 ${
                  darkMode 
                    ? 'bg-gray-700 hover:bg-gray-600' 
                    : 'bg-gradient-to-br from-pink-50 to-purple-50 hover:from-pink-100 hover:to-purple-100'
                } shadow-lg hover:shadow-2xl`}
              >
                <div className="relative mb-6">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-pink-400 shadow-lg group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute -bottom-2 -right-8">
                    <div className="relative">
                      <img
                        src={member.petImage}
                        alt={member.petName}
                        className="w-16 h-16 rounded-full object-cover border-4 border-purple-400 shadow-lg"
                      />
                      <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                        <Heart className="w-3 h-3 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
                
                <h3 className={`text-2xl font-bold mb-2 transition-colors ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  {member.name}
                </h3>
                <p className="text-pink-600 dark:text-pink-400 font-semibold mb-2">
                  {member.role}
                </p>
                <p className={`text-sm mb-4 transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {member.experience}
                </p>
                <div className={`p-4 rounded-2xl transition-colors ${
                  darkMode ? 'bg-gray-600' : 'bg-white'
                }`}>
                  <p className={`text-sm font-medium transition-colors ${
                    darkMode ? 'text-purple-400' : 'text-purple-600'
                  }`}>
                    Compañero fiel: {member.petName}
                  </p>
                  <p className={`text-xs transition-colors ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    {member.petType}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Community Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center transition-colors ${
                darkMode ? 'bg-pink-600' : 'bg-pink-100'
              }`}>
                <Users className={`w-8 h-8 transition-colors ${
                  darkMode ? 'text-white' : 'text-pink-600'
                } animate-bounce`} />
              </div>
              <div className={`text-3xl font-bold mb-2 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                10K+
              </div>
              <p className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Clientes Felices
              </p>
            </div>

            <div className="text-center">
              <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center transition-colors ${
                darkMode ? 'bg-purple-600' : 'bg-purple-100'
              }`}>
                <Heart className={`w-8 h-8 transition-colors ${
                  darkMode ? 'text-white' : 'text-purple-600'
                } animate-pulse`} />
              </div>
              <div className={`text-3xl font-bold mb-2 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                15K+
              </div>
              <p className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Mascotas Atendidas
              </p>
            </div>

            <div className="text-center">
              <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center transition-colors ${
                darkMode ? 'bg-blue-600' : 'bg-blue-100'
              }`}>
                <Award className={`w-8 h-8 transition-colors ${
                  darkMode ? 'text-white' : 'text-blue-600'
                } animate-bounce delay-150`} />
              </div>
              <div className={`text-3xl font-bold mb-2 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                50+
              </div>
              <p className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Premios Ganados
              </p>
            </div>

            <div className="text-center">
              <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center transition-colors ${
                darkMode ? 'bg-green-600' : 'bg-green-100'
              }`}>
                <Smile className={`w-8 h-8 transition-colors ${
                  darkMode ? 'text-white' : 'text-green-600'
                } animate-pulse delay-300`} />
              </div>
              <div className={`text-3xl font-bold mb-2 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                99%
              </div>
              <p className={`text-sm transition-colors ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Satisfacción
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className={`py-20 transition-colors ${
        darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-purple-50 to-pink-50'
      }`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className={`text-4xl lg:text-5xl font-bold mb-4 transition-colors ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Contacto y Redes Sociales
            </h2>
            <p className={`text-xl max-w-3xl mx-auto transition-colors ${
              darkMode ? 'text-gray-400' : 'text-gray-600'
            }`}>
              ¿Tienes preguntas? ¡Nos encanta hablar sobre mascotas!
            </p>
          </div>

          <div className={`rounded-3xl p-8 lg:p-12 border shadow-2xl transition-colors ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-pink-200'
          }`}>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="name" className={`block text-sm font-medium mb-3 transition-colors ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Tu Nombre *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 rounded-2xl border focus:outline-none transition-all duration-300 hover:scale-105 focus:scale-105 ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-pink-500' 
                        : 'bg-pink-50 border-pink-200 text-gray-900 placeholder-gray-500 focus:border-pink-500'
                    }`}
                    placeholder="¿Cómo te llamas?"
                  />
                  {errors.name && <p className="text-red-400 text-sm mt-2">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className={`block text-sm font-medium mb-3 transition-colors ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 rounded-2xl border focus:outline-none transition-all duration-300 hover:scale-105 focus:scale-105 ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-pink-500' 
                        : 'bg-pink-50 border-pink-200 text-gray-900 placeholder-gray-500 focus:border-pink-500'
                    }`}
                    placeholder="tu@email.com"
                  />
                  {errors.email && <p className="text-red-400 text-sm mt-2">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="phone" className={`block text-sm font-medium mb-3 transition-colors ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 rounded-2xl border focus:outline-none transition-all duration-300 hover:scale-105 focus:scale-105 ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-pink-500' 
                        : 'bg-pink-50 border-pink-200 text-gray-900 placeholder-gray-500 focus:border-pink-500'
                    }`}
                    placeholder="300 123 4567"
                  />
                  {errors.phone && <p className="text-red-400 text-sm mt-2">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="petType" className={`block text-sm font-medium mb-3 transition-colors ${
                    darkMode ? 'text-gray-300' : 'text-gray-700'
                  }`}>
                    Tipo de Mascota *
                  </label>
                  <select
                    id="petType"
                    name="petType"
                    value={formData.petType}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-4 rounded-2xl border focus:outline-none transition-all duration-300 hover:scale-105 focus:scale-105 ${
                      darkMode 
                        ? 'bg-gray-700 border-gray-600 text-white focus:border-pink-500' 
                        : 'bg-pink-50 border-pink-200 text-gray-900 focus:border-pink-500'
                    }`}
                  >
                    <option value="">¿Qué mascota tienes?</option>
                    {petTypes.map((pet, index) => (
                      <option key={index} value={pet.toLowerCase()}>{pet}</option>
                    ))}
                  </select>
                  {errors.petType && <p className="text-red-400 text-sm mt-2">{errors.petType}</p>}
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className={`block text-sm font-medium mb-3 transition-colors ${
                  darkMode ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  Cuéntanos más
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className={`w-full px-4 py-4 rounded-2xl border focus:outline-none transition-all duration-300 resize-none hover:scale-105 focus:scale-105 ${
                    darkMode 
                      ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:border-pink-500' 
                      : 'bg-pink-50 border-pink-200 text-gray-900 placeholder-gray-500 focus:border-pink-500'
                  }`}
                  placeholder="¿Qué necesitas para tu mascota? ¿Tienes alguna pregunta especial?"
                />
              </div>

              <button
                type="submit"
                className="group w-full py-4 bg-gradient-to-r from-pink-600 to-purple-600 text-white font-semibold rounded-2xl hover:from-pink-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center space-x-3 shadow-lg transform hover:scale-105"
              >
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <span>Enviar Mensaje</span>
                <Heart className="w-5 h-5 group-hover:scale-125 transition-transform" />
              </button>
            </form>
          </div>

          {/* Social Media & Contact Info */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Social Media */}
            <div className={`p-8 rounded-3xl transition-colors ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            } shadow-lg`}>
              <h3 className={`text-2xl font-bold mb-6 text-center transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Síguenos en Redes
              </h3>
              <div className="flex justify-center space-x-6">
                <a 
                  href="#" 
                  className={`group flex items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300 transform hover:scale-125 hover:rotate-12 ${
                    darkMode 
                      ? 'bg-gray-700 hover:bg-gradient-to-r hover:from-pink-600 hover:to-purple-600 text-gray-400 hover:text-white' 
                      : 'bg-pink-100 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 text-pink-600 hover:text-white'
                  }`}
                >
                  <Instagram className="w-8 h-8" />
                </a>
                <a 
                  href="#" 
                  className={`group flex items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300 transform hover:scale-125 hover:rotate-12 ${
                    darkMode 
                      ? 'bg-gray-700 hover:bg-blue-600 text-gray-400 hover:text-white' 
                      : 'bg-blue-100 hover:bg-blue-500 text-blue-600 hover:text-white'
                  }`}
                >
                  <Facebook className="w-8 h-8" />
                </a>
                <a 
                  href="#" 
                  className={`group flex items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300 transform hover:scale-125 hover:rotate-12 ${
                    darkMode 
                      ? 'bg-gray-700 hover:bg-red-600 text-gray-400 hover:text-white' 
                      : 'bg-red-100 hover:bg-red-500 text-red-600 hover:text-white'
                  }`}
                >
                  <Youtube className="w-8 h-8" />
                </a>
                <a 
                  href="#" 
                  className={`group flex items-center justify-center w-16 h-16 rounded-2xl transition-all duration-300 transform hover:scale-125 hover:rotate-12 ${
                    darkMode 
                      ? 'bg-gray-700 hover:bg-green-600 text-gray-400 hover:text-white' 
                      : 'bg-green-100 hover:bg-green-500 text-green-600 hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-8 h-8" />
                </a>
              </div>
              <p className={`text-center mt-6 transition-colors ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                ¡Comparte fotos de tu mascota con #PawPlanetLove!
              </p>
            </div>

            {/* Contact Info */}
            <div className={`p-8 rounded-3xl transition-colors ${
              darkMode ? 'bg-gray-800' : 'bg-white'
            } shadow-lg`}>
              <h3 className={`text-2xl font-bold mb-6 text-center transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Información de Contacto
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Phone className={`w-6 h-6 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
                  <span className={`transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    +57 1 234 5678
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <Mail className={`w-6 h-6 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
                  <span className={`transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    hola@pawplanet.com
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <MapPin className={`w-6 h-6 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
                  <span className={`transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Calle 80 #15-20, Bogotá
                  </span>
                </div>
                <div className="flex items-center space-x-4">
                  <Clock className={`w-6 h-6 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
                  <span className={`transition-colors ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                    Lun - Sáb: 9AM - 7PM
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`border-t py-16 transition-colors ${
        darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-pink-200'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Logo & Description */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-6">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg transition-colors ${
                  darkMode 
                    ? 'bg-gradient-to-r from-pink-600 to-purple-600' 
                    : 'bg-gradient-to-r from-pink-500 to-purple-500'
                }`}>
                  <PawPrint className="w-9 h-9 text-white" />
                </div>
                <div>
                  <span className={`text-3xl font-bold transition-colors ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    PawPlanet
                  </span>
                  <p className={`text-sm transition-colors ${
                    darkMode ? 'text-gray-400' : 'text-gray-600'
                  }`}>
                    Tu Tienda Favorita
                  </p>
                </div>
              </div>
              <p className={`max-w-md mb-6 leading-relaxed transition-colors ${
                darkMode ? 'text-gray-400' : 'text-gray-600'
              }`}>
                Desde 2020, hemos estado comprometidos con el bienestar y la felicidad 
                de más de 10,000 mascotas y sus familias. Porque ellos son más que mascotas, son familia.
              </p>
              
              {/* Social Media Links */}
              <div className="flex space-x-4">
                <a 
                  href="#" 
                  className={`group flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 transform hover:scale-125 hover:rotate-12 ${
                    darkMode 
                      ? 'bg-gray-800 hover:bg-gradient-to-r hover:from-pink-600 hover:to-purple-600 text-gray-400 hover:text-white' 
                      : 'bg-pink-100 hover:bg-gradient-to-r hover:from-pink-500 hover:to-purple-500 text-pink-600 hover:text-white'
                  }`}
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className={`group flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 transform hover:scale-125 hover:rotate-12 ${
                    darkMode 
                      ? 'bg-gray-800 hover:bg-blue-600 text-gray-400 hover:text-white' 
                      : 'bg-blue-100 hover:bg-blue-500 text-blue-600 hover:text-white'
                  }`}
                >
                  <Facebook className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className={`group flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 transform hover:scale-125 hover:rotate-12 ${
                    darkMode 
                      ? 'bg-gray-800 hover:bg-red-600 text-gray-400 hover:text-white' 
                      : 'bg-red-100 hover:bg-red-500 text-red-600 hover:text-white'
                  }`}
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a 
                  href="#" 
                  className={`group flex items-center justify-center w-12 h-12 rounded-xl transition-all duration-300 transform hover:scale-125 hover:rotate-12 ${
                    darkMode 
                      ? 'bg-gray-800 hover:bg-green-600 text-gray-400 hover:text-white' 
                      : 'bg-green-100 hover:bg-green-500 text-green-600 hover:text-white'
                  }`}
                >
                  <MessageSquare className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className={`font-bold mb-6 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Enlaces Rápidos
              </h4>
              <ul className="space-y-3">
                {['Productos', 'Categorías', 'Tips & Cuidados', 'Sobre Nosotros', 'Contacto'].map((link, index) => (
                  <li key={index}>
                    <button className={`text-sm transition-colors hover:text-pink-600 dark:hover:text-pink-400 ${
                      darkMode ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Info */}
            <div>
              <h4 className={`font-bold mb-6 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                Información
              </h4>
              <ul className="space-y-3">
                <li className={`text-sm transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Lun - Sáb: 9AM - 7PM
                </li>
                <li className={`text-sm transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Calle 80 #15-20, Bogotá
                </li>
                <li className={`text-sm transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  +57 1 234 5678
                </li>
                <li className={`text-sm transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  Envío Express 24h
                </li>
                <li className={`text-sm transition-colors ${
                  darkMode ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  500+ productos premium
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className={`border-t pt-8 flex flex-col md:flex-row justify-between items-center transition-colors ${
            darkMode ? 'border-gray-800' : 'border-pink-200'
          }`}>
            <div className={`text-sm mb-4 md:mb-0 transition-colors flex items-center space-x-2 ${
              darkMode ? 'text-gray-500' : 'text-gray-600'
            }`}>
              <PawPrint className="w-4 h-4" />
              <span>© 2025 PawPlanet. Todos los derechos reservados.</span>
              <PawPrint className="w-4 h-4" />
            </div>
            <div className="flex space-x-6">
              <button className={`text-sm transition-colors hover:text-pink-600 dark:hover:text-pink-400 ${
                darkMode ? 'text-gray-500' : 'text-gray-600'
              }`}>
                Términos de Servicio
              </button>
              <button className={`text-sm transition-colors hover:text-pink-600 dark:hover:text-pink-400 ${
                darkMode ? 'text-gray-500' : 'text-gray-600'
              }`}>
                Política de Privacidad
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Success Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className={`rounded-3xl p-8 border max-w-md mx-4 shadow-2xl transform animate-bounce transition-colors ${
            darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-pink-200'
          }`}>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h3 className={`text-2xl font-bold mb-4 transition-colors ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                ¡Mensaje Enviado!
              </h3>
              <p className={`mb-2 transition-colors ${
                darkMode ? 'text-gray-300' : 'text-gray-600'
              }`}>
                Gracias por contactarnos
              </p>
              <p className={`text-sm transition-colors ${
                darkMode ? 'text-pink-400' : 'text-pink-600'
              }`}>
                Te responderemos pronto para ayudarte con tu mascota 🐾💕
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/573001234567"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-r from-green-600 to-green-500 hover:from-green-700 hover:to-green-600 text-white rounded-full flex items-center justify-center shadow-2xl transform hover:scale-110 transition-all duration-300 z-40 animate-bounce"
      >
        <MessageSquare className="w-8 h-8" />
      </a>
    </div>
  );
};

export default PetStore;