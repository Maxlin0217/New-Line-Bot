
import React, { useState, useMemo } from 'react';
import { 
  BotStep, 
  Product, 
  ProductType, 
  CalculationResult, 
  Order 
} from './types';
import { PRODUCTS } from './constants';
import { calculateUsage, calculatePalletsFromBags } from './services/calculatorService';
import { 
  ChevronLeft, 
  MessageCircle, 
  Calculator, 
  Truck, 
  MapPin, 
  CheckCircle2, 
  Send,
  Home,
  ExternalLink,
  Search,
  CornerUpLeft,
  Info,
  Palette,
  Layers,
  ArrowRight
} from 'lucide-react';

// --- 定義 UI 零件組件 (移出 App 外部以維持穩定性) ---

const BotMessage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-start space-x-2 mb-4 animate-in fade-in slide-in-from-left-4 duration-300">
    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 shadow-lg border-2 border-white">
      <span className="text-white text-[10px] font-black italic">MF</span>
    </div>
    <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm max-w-[85%] text-gray-800 border border-gray-100">
      {children}
    </div>
  </div>
);

const UserMessage: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-start justify-end space-x-2 mb-4 animate-in fade-in slide-in-from-right-4 duration-300">
    <div className="bg-[#95eb67] p-3 rounded-2xl rounded-tr-none shadow-sm max-w-[85%] text-gray-800 text-right border border-[#86d45d]">
      {children}
    </div>
  </div>
);

const ActionButton: React.FC<{ 
  label: string; 
  onClick: () => void; 
  primary?: boolean; 
  icon?: React.ReactNode; 
  disabled?: boolean; 
  danger?: boolean; 
  small?: boolean 
}> = ({ label, onClick, primary, icon, disabled, danger, small }) => (
  <button 
    disabled={disabled}
    onClick={onClick}
    className={`w-full ${small ? 'py-2 px-3 text-xs' : 'py-3 px-4 text-sm'} rounded-xl flex items-center justify-center space-x-2 font-black tracking-tight transition-all active:scale-95 ${
      disabled ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' :
      danger ? 'bg-red-50 border-2 border-red-100 text-red-600 hover:bg-red-100 shadow-sm' :
      primary ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md border-b-4 border-blue-800' : 'bg-white border-2 border-gray-100 text-gray-700 hover:bg-gray-50 shadow-sm border-b-4 border-gray-200'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

// --- 主應用程式 ---

const App: React.FC = () => {
  const [step, setStep] = useState<BotStep>(BotStep.SELECT_SERIES);
  const [selectedSeries, setSelectedSeries] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [inputMode, setInputMode] = useState<'BAGS' | 'AREA'>('AREA');
  const [inputValue, setInputValue] = useState<string>('');
  const [thickness, setThickness] = useState<string>('1.5');
  const [calcResult, setCalcResult] = useState<CalculationResult | null>(null);
  const [address, setAddress] = useState<string>('');
  const [contact, setContact] = useState<string>('');
  const [orders, setOrders] = useState<Order[]>([]);

  // Get all unique top-level categories for Tank Bricks
  const brickSeriesList = useMemo(() => {
    const series = new Set(PRODUCTS.filter(p => p.type === ProductType.BRICK).map(p => p.category));
    return Array.from(series);
  }, []);

  // Category listing for specific series
  const currentSubCategories = useMemo(() => {
    if (!selectedSeries) return [];
    const cats = new Set(PRODUCTS.filter(p => p.category === selectedSeries).map(p => p.subCategory));
    return Array.from(cats).filter(Boolean) as string[];
  }, [selectedSeries]);

  // Filter products based on series AND subCategory
  const filteredProducts = useMemo(() => {
    if (selectedSeries === "上好牌砂漿系列") {
      return PRODUCTS.filter(p => p.category === selectedSeries);
    }
    if (selectedCategory) {
      return PRODUCTS.filter(p => p.category === selectedSeries && p.subCategory === selectedCategory);
    }
    return [];
  }, [selectedSeries, selectedCategory]);

  const handleReset = () => {
    setStep(BotStep.SELECT_SERIES);
    setSelectedSeries(null);
    setSelectedCategory(null);
    setSelectedProduct(null);
    setSelectedColor('');
    setCalcResult(null);
    setInputValue('');
    setAddress('');
    setContact('');
  };

  const handleBack = () => {
    if (step === BotStep.SELECT_CATEGORY) setStep(BotStep.SELECT_SERIES);
    else if (step === BotStep.SELECT_PRODUCT) {
      if (selectedSeries === "上好牌砂漿系列") setStep(BotStep.SELECT_SERIES);
      else setStep(BotStep.SELECT_CATEGORY);
    }
    else if (step === BotStep.SELECT_COLOR) setStep(BotStep.SELECT_PRODUCT);
    else if (step === BotStep.INPUT_MODE) {
      if (selectedProduct?.type === ProductType.BRICK) setStep(BotStep.SELECT_COLOR);
      else setStep(BotStep.SELECT_PRODUCT);
    }
    else if (step === BotStep.INPUT_VALUE) setStep(BotStep.INPUT_MODE);
    else if (step === BotStep.INPUT_THICKNESS) setStep(BotStep.INPUT_VALUE);
    else if (step === BotStep.CONFIRM_CALCULATION) {
      if (selectedProduct?.type === ProductType.MORTAR && inputMode === 'AREA') setStep(BotStep.INPUT_THICKNESS);
      else setStep(BotStep.INPUT_VALUE);
    }
    else if (step === BotStep.INPUT_ORDER_DETAILS) setStep(BotStep.CONFIRM_CALCULATION);
  };

  const executeCalculation = () => {
    if (!selectedProduct) return;

    if (inputMode === 'AREA') {
      const ping = parseFloat(inputValue);
      const thk = parseFloat(thickness);
      const result = calculateUsage(selectedProduct, ping, thk);
      setCalcResult(result);
    } else {
      const bags = parseInt(inputValue);
      const pallets = calculatePalletsFromBags(selectedProduct, bags);
      setCalcResult({
        totalQuantity: bags,
        unit: selectedProduct.type === ProductType.MORTAR ? "包" : "塊",
        pallets: pallets,
        areaM2: 0,
        weightKg: bags * (selectedProduct.package_kg || 0)
      });
    }
    setStep(BotStep.CONFIRM_CALCULATION);
  };

  const finalizeOrder = () => {
    if (!selectedProduct || !calcResult) return;
    const newOrder: Order = {
      id: `MF-${Date.now().toString().slice(-6)}`,
      product: selectedProduct,
      quantity: calcResult.totalQuantity,
      pallets: calcResult.pallets,
      area: inputMode === 'AREA' ? parseFloat(inputValue) : undefined,
      thickness: selectedProduct.type === ProductType.MORTAR ? parseFloat(thickness) : undefined,
      color: selectedColor || undefined,
      address,
      contact,
      timestamp: new Date().toLocaleString()
    };
    setOrders([newOrder, ...orders]);
    setStep(BotStep.ORDER_SUMMARY);
  };

  const getGoogleMapsLink = (addr: string) => {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addr)}`;
  };

  return (
    <div className="min-h-screen line-chat-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[#ebebeb] rounded-[2.5rem] shadow-2xl overflow-hidden border-[12px] border-gray-900 flex flex-col h-[850px] relative">
        
        {/* Phone Header */}
        <div className="bg-gray-900 px-6 py-4 pt-8 flex items-center justify-between text-white">
          <div className="flex items-center space-x-2">
            <button onClick={handleBack} className={step === BotStep.SELECT_SERIES ? 'opacity-0 pointer-events-none' : 'hover:bg-gray-700 p-1 rounded transition-colors'}>
              <ChevronLeft size={24} />
            </button>
            <span className="font-black tracking-tighter text-sm italic">MIN-FENG ASSISTANT</span>
          </div>
          <button onClick={handleReset} className="hover:bg-gray-700 p-1 rounded transition-colors">
            <Home size={20} />
          </button>
        </div>

        {/* Chat Content */}
        <div className="flex-grow overflow-y-auto p-4 flex flex-col space-y-2">
          {step === BotStep.SELECT_SERIES && (
            <BotMessage>
              <p className="font-black text-blue-600 mb-1">您好！民峰建材為您服務。</p>
              <p className="text-sm font-bold text-gray-600">請選擇產品大類開始諮詢：</p>
            </BotMessage>
          )}

          {step === BotStep.SELECT_SERIES && (
            <div className="grid grid-cols-1 gap-3 mt-2">
              <ActionButton 
                label="🏗️ 上好牌砂漿系列" 
                onClick={() => {
                  setSelectedSeries("上好牌砂漿系列");
                  setStep(BotStep.SELECT_PRODUCT);
                }} 
              />
              <div className="border-t-2 border-gray-200 my-2 pt-2 flex items-center space-x-2">
                <Truck size={16} className="text-gray-400" />
                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">坦克磚系列目錄</span>
              </div>
              {brickSeriesList.map(seriesName => (
                <ActionButton 
                  key={seriesName}
                  label={seriesName} 
                  onClick={() => {
                    setSelectedSeries(seriesName);
                    setStep(BotStep.SELECT_CATEGORY);
                  }} 
                />
              ))}
            </div>
          )}

          {step === BotStep.SELECT_CATEGORY && (
            <>
              <UserMessage>查看 {selectedSeries} 細項</UserMessage>
              <BotMessage>
                <p className="text-sm font-black mb-3 text-gray-700 flex items-center space-x-2">
                  <Layers size={16} className="text-blue-500" />
                  <span>請選擇產品規格分類：</span>
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {currentSubCategories.map(cat => (
                    <ActionButton 
                      key={cat}
                      label={cat}
                      onClick={() => {
                        setSelectedCategory(cat);
                        setStep(BotStep.SELECT_PRODUCT);
                      }}
                    />
                  ))}
                  <div className="pt-2">
                    <ActionButton 
                      label="返回產品大類" 
                      onClick={() => setStep(BotStep.SELECT_SERIES)}
                      icon={<CornerUpLeft size={16} />}
                      danger
                      small
                    />
                  </div>
                </div>
              </BotMessage>
            </>
          )}

          {step >= BotStep.SELECT_PRODUCT && (selectedSeries === "上好牌砂漿系列" || selectedCategory) && (
            <>
              <UserMessage>查看 {selectedSeries === "上好牌砂漿系列" ? "砂漿產品" : selectedCategory}</UserMessage>
              <BotMessage>
                <div className="flex items-center space-x-2 mb-3 text-blue-600 border-b pb-1">
                  <Search size={16} />
                  <span className="text-xs font-black uppercase tracking-widest">Product Catalog</span>
                </div>
                <div className="space-y-2 max-h-[450px] overflow-y-auto pr-1">
                  {filteredProducts.map(p => (
                    <div 
                      key={p.sku} 
                      onClick={() => {
                        setSelectedProduct(p);
                        if (p.type === ProductType.BRICK) setStep(BotStep.SELECT_COLOR);
                        else setStep(BotStep.INPUT_MODE);
                      }}
                      className={`bg-white border-2 rounded-2xl p-3 flex items-center space-x-4 cursor-pointer transition-all hover:border-blue-400 hover:shadow-lg ${selectedProduct?.sku === p.sku ? 'border-blue-500 bg-blue-50' : 'border-gray-50'}`}
                    >
                      <div className="relative">
                        <img src={p.image_url} alt={p.name} className="w-16 h-16 rounded-xl object-cover bg-gray-100 border shadow-inner" />
                        {p.type === ProductType.BRICK && <div className="absolute -bottom-1 -right-1 bg-blue-600 text-white p-1 rounded-full"><Layers size={10} /></div>}
                      </div>
                      <div className="flex-grow">
                        <p className="text-sm font-black text-gray-800 leading-tight">{p.name}</p>
                        <p className="text-[10px] text-blue-600 font-black mt-1 uppercase tracking-tighter">{p.spec}</p>
                        {p.pieces_per_sqm && <p className="text-[9px] text-gray-400 font-bold">規格密度: {p.pieces_per_sqm} 塊/m²</p>}
                      </div>
                      <ArrowRight size={14} className="text-gray-200" />
                    </div>
                  ))}
                  <div className="pt-2">
                    <ActionButton 
                      label="返回上一頁" 
                      onClick={handleBack}
                      icon={<CornerUpLeft size={16} />}
                      danger
                      small
                    />
                  </div>
                </div>
              </BotMessage>
            </>
          )}

          {step >= BotStep.SELECT_COLOR && selectedProduct?.type === ProductType.BRICK && (
            <>
              <UserMessage>選擇了 {selectedProduct.name}</UserMessage>
              <BotMessage>
                <div className="flex items-center space-x-2 mb-3 text-orange-500 font-black">
                  <Palette size={18} />
                  <span>指定成品顏色：</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(selectedProduct.available_colors || ["水泥原色"]).map(color => (
                    <button 
                      key={color}
                      onClick={() => {
                        setSelectedColor(color);
                        setStep(BotStep.INPUT_MODE);
                      }}
                      className={`py-2 px-1 rounded-xl border-2 text-[10px] font-black transition-all active:scale-90 ${selectedColor === color ? 'bg-orange-500 border-orange-500 text-white shadow-md' : 'bg-white border-gray-100 text-gray-500 shadow-sm'}`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </BotMessage>
            </>
          )}

          {step >= BotStep.INPUT_MODE && selectedProduct && (
            <>
              <UserMessage>{selectedProduct.type === ProductType.BRICK ? `選擇顏色: ${selectedColor}` : '型號確認'}</UserMessage>
              <BotMessage>
                <p className="text-sm font-black mb-3 text-gray-700">請問如何輸入需求？</p>
                <div className="flex space-x-2">
                  <ActionButton 
                    label="依照預計包數/塊數" 
                    onClick={() => {
                      setInputMode('BAGS');
                      setStep(BotStep.INPUT_VALUE);
                    }} 
                  />
                  <ActionButton 
                    label="依照施工現場坪數" 
                    onClick={() => {
                      setInputMode('AREA');
                      setStep(BotStep.INPUT_VALUE);
                    }} 
                  />
                </div>
              </BotMessage>
            </>
          )}

          {step >= BotStep.INPUT_VALUE && (
            <>
              <UserMessage>{inputMode === 'BAGS' ? '按包數/塊數' : '按坪數估算'}</UserMessage>
              <BotMessage>
                <p className="text-sm font-black mb-3 text-gray-700">請輸入數量 ({inputMode === 'BAGS' ? (selectedProduct?.type === ProductType.MORTAR ? '包' : '塊') : '坪'})：</p>
                <div className="flex items-center space-x-2 bg-white p-2 rounded-2xl border-2 border-blue-100 shadow-inner">
                  <input 
                    type="number" 
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="0"
                    className="flex-grow p-1 text-xl font-black text-center focus:outline-none"
                    autoFocus
                  />
                  <button 
                    disabled={!inputValue}
                    onClick={() => {
                      if (selectedProduct?.type === ProductType.MORTAR && inputMode === 'AREA') {
                        setStep(BotStep.INPUT_THICKNESS);
                      } else {
                        executeCalculation();
                      }
                    }}
                    className="bg-blue-600 text-white p-3 rounded-xl disabled:opacity-50 active:scale-95 shadow-md"
                  >
                    <Send size={18} />
                  </button>
                </div>
              </BotMessage>
            </>
          )}

          {step >= BotStep.INPUT_THICKNESS && selectedProduct?.type === ProductType.MORTAR && (
            <BotMessage>
              <p className="text-sm font-black mb-3 text-gray-700">請輸入施作厚度 (公分)：</p>
              <div className="flex items-center space-x-2 bg-white p-2 rounded-2xl border-2 border-blue-100 shadow-inner">
                <input 
                  type="number" 
                  step="0.1"
                  value={thickness}
                  onChange={(e) => setThickness(e.target.value)}
                  className="flex-grow p-1 text-xl font-black text-center focus:outline-none"
                />
                <span className="text-blue-500 font-black px-2">cm</span>
                <button 
                  onClick={executeCalculation}
                  className="bg-blue-600 text-white p-3 rounded-xl active:scale-95 shadow-md"
                >
                  <Send size={18} />
                </button>
              </div>
            </BotMessage>
          )}

          {step >= BotStep.CONFIRM_CALCULATION && calcResult && (
            <BotMessage>
              <div className="p-1">
                <div className="flex items-center space-x-2 text-blue-600 mb-4 font-black border-b-2 border-blue-50 pb-2">
                  <Calculator size={20} />
                  <span className="italic uppercase tracking-tighter">Calculation Report</span>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-3xl p-5 space-y-4 mb-5 border-2 border-blue-100 shadow-sm relative overflow-hidden">
                   <div className="absolute top-0 right-0 p-2 opacity-5"><Calculator size={60} /></div>
                  <div className="relative z-10">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Target Product</p>
                    <p className="text-base font-black text-gray-800">{selectedProduct?.name} {selectedColor ? `(${selectedColor})` : ''}</p>
                    <p className="text-[10px] text-blue-500 font-bold italic">{selectedProduct?.spec}</p>
                  </div>
                  <div className="flex justify-between items-end border-t border-blue-50 pt-4">
                    <span className="text-xs font-black text-gray-400 uppercase">總需求數量</span>
                    <span className="text-2xl font-black text-blue-700 leading-none">{calcResult.totalQuantity} <small className="text-xs font-bold">{calcResult.unit}</small></span>
                  </div>
                  <div className="flex justify-between items-end border-t border-blue-50 pt-4">
                    <span className="text-xs font-black text-gray-400 uppercase">預估棧板數</span>
                    <span className="text-2xl font-black text-orange-600 leading-none">{calcResult.pallets} <small className="text-xs font-bold">棧板</small></span>
                  </div>
                  <div className="mt-2 flex items-center space-x-2 text-gray-400">
                    <Info size={14} />
                    <p className="text-[10px] font-bold italic">計算已含 5% 標準工程損耗</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <ActionButton 
                    label="確認預估，生成訂單" 
                    primary 
                    onClick={() => setStep(BotStep.INPUT_ORDER_DETAILS)} 
                  />
                  <ActionButton 
                    label="重新設定需求" 
                    onClick={() => setStep(BotStep.INPUT_MODE)} 
                  />
                </div>
              </div>
            </BotMessage>
          )}

          {step >= BotStep.INPUT_ORDER_DETAILS && (
            <BotMessage>
              <p className="text-sm font-black mb-3 text-gray-700 flex items-center space-x-1">
                <Truck size={18} className="text-blue-500" />
                <span>配送資訊填寫：</span>
              </p>
              <div className="space-y-3">
                <div className="relative">
                  <MapPin className="absolute left-4 top-4 text-gray-300" size={18} />
                  <input 
                    type="text" 
                    placeholder="工地配送地址 (市/區/路...)" 
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full p-4 pl-12 rounded-2xl border-2 border-gray-100 text-sm font-bold focus:border-blue-500 outline-none transition-all shadow-sm"
                  />
                </div>
                <div className="relative">
                  <Info className="absolute left-4 top-4 text-gray-300" size={18} />
                  <input 
                    type="text" 
                    placeholder="現場聯絡人 / 手機電話..." 
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    className="w-full p-4 pl-12 rounded-2xl border-2 border-gray-100 text-sm font-bold focus:border-blue-500 outline-none transition-all shadow-sm"
                  />
                </div>
                <ActionButton 
                  label="正式傳送預約訂單" 
                  primary 
                  disabled={!address || !contact}
                  onClick={finalizeOrder} 
                />
              </div>
            </BotMessage>
          )}

          {step === BotStep.ORDER_SUMMARY && orders.length > 0 && (
            <div className="mt-4 animate-in zoom-in-95 duration-700 pb-10">
              <div className="bg-white rounded-[2.5rem] p-7 shadow-2xl border-t-[12px] border-green-500 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-5 text-green-500 rotate-12"><CheckCircle2 size={120} /></div>
                
                <div className="flex flex-col items-center mb-6">
                  <div className="bg-green-100 p-3 rounded-full mb-3 shadow-inner">
                    <CheckCircle2 size={32} className="text-green-600" />
                  </div>
                  <span className="font-black text-2xl italic tracking-tighter text-green-600 uppercase leading-none">Order Sent</span>
                  <span className="text-[9px] font-black text-gray-300 tracking-[0.4em] uppercase mt-2">Min-Feng Construction Materials</span>
                </div>

                <div className="space-y-5 text-gray-700">
                  <div className="flex justify-between items-center border-b border-dashed pb-4">
                    <span className="text-[10px] font-black text-gray-400 uppercase">Transaction Hash</span>
                    <span className="font-mono font-black text-xs text-gray-800 tracking-tighter">{orders[0].id}</span>
                  </div>
                  
                  <div className="bg-gray-50/80 p-5 rounded-3xl border-2 border-gray-50">
                    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-1">Delivery Content</p>
                    <p className="font-black text-gray-800 text-base leading-tight">{orders[0].product.name}</p>
                    {orders[0].color && <p className="text-[11px] font-black text-orange-500 mt-1 flex items-center space-x-1"><Palette size={10} /> <span>指定顏色: {orders[0].color}</span></p>}
                    <div className="flex justify-between items-end mt-4">
                      <span className="text-3xl font-black text-blue-600 leading-none">{orders[0].quantity} <small className="text-xs font-bold">{orders[0].product.type === ProductType.MORTAR ? '包' : '塊'}</small></span>
                      <span className="text-xs font-black text-orange-600 bg-orange-50 px-3 py-1 rounded-full uppercase tracking-tighter">{orders[0].pallets} 棧板</span>
                    </div>
                  </div>

                  <div className="space-y-4 pt-2">
                    <div className="flex items-start space-x-4">
                      <div className="bg-red-50 p-3 rounded-2xl text-red-500 flex-shrink-0 shadow-sm"><MapPin size={20} /></div>
                      <div className="flex-grow">
                        <p className="text-[10px] text-gray-400 font-black uppercase mb-1">Destination</p>
                        <p className="text-sm font-black text-gray-800 leading-snug">{orders[0].address}</p>
                        <a 
                          href={getGoogleMapsLink(orders[0].address)} 
                          target="_blank" 
                          rel="noreferrer"
                          className="inline-flex items-center space-x-2 text-xs text-blue-500 hover:text-blue-700 mt-2 font-black uppercase tracking-tighter"
                        >
                          <ExternalLink size={14} />
                          <span>司機端 Google Map 導航</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => alert("訂單卡片已生成！點擊後將為您跳轉至官方 LINE 客服專員對話區進行人工複核。")}
                  className="w-full mt-10 bg-green-500 text-white py-5 rounded-[2rem] font-black flex items-center justify-center space-x-3 hover:bg-green-600 active:scale-95 transition-all shadow-xl border-b-8 border-green-700"
                >
                  <Send size={24} />
                  <span className="text-lg">確認送出並聯絡專員</span>
                </button>
              </div>
              <p className="text-center text-gray-400 text-[10px] mt-10 font-black uppercase tracking-[0.4em] italic">
                Quality Bricks & Mortar for a Better Future
              </p>
            </div>
          )}
        </div>

        {/* LINE Footer */}
        <div className="bg-white border-t-2 border-gray-100 p-2 flex justify-around items-center h-20 shadow-2xl">
          <div className="flex flex-col items-center opacity-40 cursor-pointer group" onClick={handleReset}>
            <MessageCircle size={22} className="group-hover:text-blue-500 transition-colors" />
            <span className="text-[10px] font-black uppercase mt-1">Chat</span>
          </div>
          <div className="flex flex-col items-center text-blue-600">
            <Calculator size={22} />
            <span className="text-[10px] font-black uppercase mt-1">Estimator</span>
          </div>
          <div className="bg-blue-600 p-3 rounded-full -mt-14 shadow-2xl text-white border-[8px] border-[#ebebeb] transition-transform hover:scale-110 active:scale-90 relative">
             <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
            <Truck size={32} />
          </div>
          <div className="flex flex-col items-center opacity-40">
            <MapPin size={22} />
            <span className="text-[10px] font-black uppercase mt-1">Logistic</span>
          </div>
          <div className="flex flex-col items-center opacity-40">
            <CheckCircle2 size={22} />
            <span className="text-[10px] font-black uppercase mt-1">Booking</span>
          </div>
        </div>
      </div>
      
      {/* Side Specification Panel */}
      <div className="hidden lg:flex flex-col w-[400px] ml-12 space-y-8 text-white self-start pt-10">
        <div className="bg-gray-900/95 backdrop-blur-2xl p-10 rounded-[3.5rem] shadow-2xl border border-gray-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 font-black text-9xl">MF</div>
          <h2 className="text-3xl font-black mb-8 border-b-4 border-blue-600 pb-4 text-blue-400 italic tracking-tighter uppercase">民峰產品技術手冊</h2>
          <div className="space-y-10 relative z-10">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-blue-600 p-2 rounded-xl"><Layers size={20} /></div>
                <h3 className="text-xl font-black text-white uppercase italic">全方位磚類目錄</h3>
              </div>
              <p className="text-[11px] text-gray-400 font-bold mb-4 leading-relaxed">
                涵蓋透水、植草、連鎖、空心與景觀圍牆磚。所有數據依據標準工程規格精確配算，確保現場材料精準不浪費。
              </p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-800/50 p-3 rounded-2xl border border-gray-700">
                  <span className="text-[9px] font-black text-gray-500 block uppercase mb-1">植草磚</span>
                  <span className="text-xs font-bold text-green-400">大中小/雙孔/GB1</span>
                </div>
                <div className="bg-gray-800/50 p-3 rounded-2xl border border-gray-700">
                  <span className="text-[9px] font-black text-gray-500 block uppercase mb-1">透水磚</span>
                  <span className="text-xs font-bold text-blue-400">長方形/正方形</span>
                </div>
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="bg-orange-600 p-2 rounded-xl"><Calculator size={20} /></div>
                <h3 className="text-xl font-black text-white uppercase italic">智慧用量算法</h3>
              </div>
              <p className="text-[11px] text-gray-400 font-bold mb-4 leading-relaxed">
                系統自動根據施作坪數，換算為公尺規格後乘以密度，並預留工程裁切損耗率。
              </p>
              <ul className="text-xs text-gray-300 space-y-3 font-bold pl-2">
                <li className="flex items-center space-x-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div> <span>密度數據來源：民峰官方規格表</span></li>
                <li className="flex items-center space-x-2"><div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div> <span>棧板容量：依包裝大小自動切分</span></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-700 to-blue-900 p-10 rounded-[3.5rem] shadow-2xl relative overflow-hidden group">
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-4">
              <MapPin size={24} className="text-white" />
              <h3 className="font-black text-2xl italic uppercase tracking-tighter">Site Navigator</h3>
            </div>
            <p className="text-sm text-blue-100 leading-relaxed font-bold italic">
              "Connecting factory logic to construction sites."
            </p>
            <p className="text-[11px] text-blue-200 mt-4 leading-relaxed">
              訂單產出後自動生成 Google Maps 位置導航連結。司機可透過行動裝置一鍵導引至工地確切座標，縮短配送溝通成本。
            </p>
          </div>
          <Truck size={160} className="absolute -bottom-10 -right-10 opacity-10 transform rotate-12 group-hover:translate-x-6 transition-transform duration-[1.5s]" />
        </div>
      </div>
    </div>
  );
};

export default App;
