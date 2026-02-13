/**
 * Order Form Hook
 * 
 * Custom hook for the Order creation/edit form.
 * This is the React equivalent of the page.ctrl logic in order.html.
 * 
 * Handles:
 * - Multiple dependent lookups (dealer -> model -> modification -> color)
 * - Price calculations with add-options
 * - Complex validation rules (tip_contract, price_first limits)
 * - Status management
 */

import { useState, useCallback, useEffect, useMemo } from 'react';
import { useFormLogic } from '../useFormLogic';
import { useLookup } from '../../useLookup';
import { apiClient } from '@/lib/api/client';

// ============================================================================
// Types
// ============================================================================

export interface OrderData {
  order_id?: number;
  dealer_id?: number;
  dealer_code?: string;
  client_id?: number;
  client_lizing_id?: number;
  model_id?: number;
  modification_id?: number;
  option_set_id?: number;
  color_id?: number;
  interior_color_id?: number;
  action_id?: number;
  agentdealer_id?: number;
  directordealer_id?: number;
  contract_lang?: 'ru' | 'uz';
  tip_contract?: 'A' | 'L' | 'M' | 'K' | string;
  price_first?: number;
  price?: number;
  price_total?: number;
  price_addoption?: number;
  description?: string;
  cooperation?: string;
  captcha?: string;
  addoptions?: AddOption[];
  items?: { price_monthly?: number }[];
}

export interface OrderQuery {
  dealer_name?: string;
  client_name?: string;
  client_lizing_name?: string;
  model_name?: string;
  modification_name?: string;
  color_name?: string;
  interior_color_name?: string;
  action_name?: string;
  agentdealer_name?: string;
  directordealer_name?: string;
  
  client_kind: 'N' | 'L';
  
  // Car data
  price?: number;
  queue?: number;
  hold?: string;
  expecting_date?: string;
  in_dealer?: number;
  producing?: 'Y' | 'N';
  
  // Car specs
  fuel_consumption?: string;
  horsepower?: string;
  transmission?: string;
  acceleration?: string;
  specification1?: string;
  specification2?: string;
  specification3?: string;
  specification4?: string;
  descriptions?: string;
  
  // Color
  hex_value?: string;
  photo_sha?: string;
  photo?: string;
  border_color?: string;
  
  // Options
  option_names?: string[];
  addoptions: AddOption[];
  addoption_sum: number;
  price_total: number;
  addoption_sum_str: string;
  price_total_str: string;
  
  // Action
  action_price?: number;
  prepayment_amount?: number;
  action_has_prepayment?: boolean;
  
  // UI
  captcha_url?: string;
  deal_time?: string;
  
  // Client history
  client_history?: Array<{
    dealer: string;
    state: string;
    order_date: string;
    vin_code: string;
    model: string;
    modification: string;
    color: string;
  }>;
}

export interface AddOption {
  id: number;
  name: string;
  value: '0' | '1';
  price: number;
  text?: string;
  price2?: string;
}

export interface UseOrderFormOptions {
  initialData?: Partial<OrderData>;
  model?: Record<string, unknown>;
  onSaveSuccess?: (orderId: number) => void;
  onClose?: () => void;
}

// ============================================================================
// Order Status Configuration
// ============================================================================

export const ORDER_STATES: Record<string, string> = {
  'D': 'Черновик',
  'N': 'Новый',
  'Q': 'В очереди',
  'P': 'Запланирован',
  'W': 'Ожидание',
  'B': 'Привязка',
  'C': 'Завершен',
  'A': 'Архив', // Note: 'A' is Archived here, not Active!
  'R': 'Резерв',
};

export const HISTORY_ORDER_STATES: Record<string, string> = {
  'A': 'Архив',
  'C': 'Отменен', // Note: 'C' is Cancelled here, not Completed!
};

// ============================================================================
// Hook
// ============================================================================

export function useOrderForm(options: UseOrderFormOptions = {}) {
  const { initialData, model, onSaveSuccess, onClose } = options;

  // Base form logic
  const form = useFormLogic<OrderData>({
    apiPath: 'ap/order',
    initialData: {
      contract_lang: 'ru',
      tip_contract: 'A',
      price_first: 0,
      addoptions: [],
      items: [],
      ...initialData,
    },
    model,
    validate: validateOrder,
    beforeSave: prepareOrderData,
    onSaveSuccess: (result) => {
      if (typeof result === 'number') {
        onSaveSuccess?.(result);
      }
    },
  });

  // Query state (q in Biruni)
  const [q, setQ] = useState<OrderQuery>({
    client_kind: 'N',
    addoptions: [],
    addoption_sum: 0,
    price_total: 0,
    addoption_sum_str: '0',
    price_total_str: '0',
    captcha_url: `/backend/captcha?${+new Date()}`,
  });

  // ============================================================================
  // Lookup Queries
  // ============================================================================

  const dealersLookup = useLookup({
    queryPath: 'ap/dealers',
    displayField: 'name',
    valueField: 'dealer_id',
  });

  const clientsLookup = useLookup({
    queryPath: 'ap/clients',
    displayField: 'name',
    valueField: 'client_id',
    extraParams: { client_kind: q.client_kind },
  });

  const modelsLookup = useLookup({
    queryPath: 'ap/models',
    displayField: 'name',
    valueField: 'model_id',
    extraParams: { dealer_id: form.data.dealer_id },
    enabled: !!form.data.dealer_id,
  });

  const modificationsLookup = useLookup({
    queryPath: 'ap/modifications',
    displayField: 'name',
    valueField: 'modification_id',
    extraParams: { model_id: form.data.model_id },
    enabled: !!form.data.model_id,
  });

  const colorsLookup = useLookup({
    queryPath: 'ap/colors',
    displayField: 'name',
    valueField: 'color_id',
    extraParams: { modification_id: form.data.modification_id },
    enabled: !!form.data.modification_id,
  });

  const actionsLookup = useLookup({
    queryPath: 'ap/actions',
    displayField: 'name',
    valueField: 'action_id',
    extraParams: {
      dealer_id: form.data.dealer_id,
      client_kind: q.client_kind,
    },
    enabled: !!form.data.dealer_id,
  });

  // ============================================================================
  // Cascading Selection Handlers
  // ============================================================================

  const setDealer = useCallback((row: { dealer_id: number; name: string; code: string } | null) => {
    if (row) {
      form.setFields({
        dealer_id: row.dealer_id,
        dealer_code: row.code,
      });
      setQ(prev => ({ ...prev, dealer_name: row.name }));
      
      // Clear dependent fields
      clearAgents();
      clearActions();
    }
  }, [form]);

  const deleteDealer = useCallback(() => {
    form.setFields({
      dealer_id: undefined,
      dealer_code: undefined,
    });
    setQ(prev => ({ ...prev, dealer_name: undefined }));
    clearAgents();
    clearActions();
  }, [form]);

  const setModel = useCallback((row: { model_id: number; name: string } | null) => {
    if (row) {
      form.setField('model_id', row.model_id);
      setQ(prev => ({ ...prev, model_name: row.name }));
      clearModelData();
    }
  }, [form]);

  const deleteModel = useCallback(() => {
    form.setField('model_id', undefined);
    setQ(prev => ({ ...prev, model_name: undefined }));
    clearModelData();
  }, [form]);

  const setModification = useCallback(async (row: { modification_id: number; name?: string } | null) => {
    if (row) {
      form.setField('modification_id', row.modification_id);
      setQ(prev => ({ ...prev, modification_name: row.name }));
      
      // Load modification data
      await loadModificationData(row.modification_id);
      await loadCarData();
      await refreshAddoptions();
    }
  }, [form]);

  const deleteModification = useCallback(() => {
    form.setFields({
      modification_id: undefined,
      option_set_id: undefined,
    });
    setQ(prev => ({
      ...prev,
      modification_name: undefined,
      option_names: [],
      producing: undefined,
    }));
    refreshAddoptions();
  }, [form]);

  const setColor = useCallback(async (row: { color_id: number; name?: string; hex_value?: string; photo_sha?: string } | null) => {
    if (row) {
      form.setField('color_id', row.color_id);
      setQ(prev => ({
        ...prev,
        color_name: row.name,
        hex_value: row.hex_value,
        photo_sha: row.photo_sha,
        photo: row.photo_sha ? `/util/file?sha=${row.photo_sha}&width=500&height=500` : undefined,
        border_color: calculateBorderColor(row.hex_value),
      }));
      await loadCarData();
    }
  }, [form]);

  const deleteColor = useCallback(() => {
    form.setField('color_id', undefined);
    setQ(prev => ({
      ...prev,
      color_name: undefined,
      hex_value: undefined,
      photo_sha: undefined,
      photo: undefined,
      border_color: '#ccc',
    }));
  }, [form]);

  // ============================================================================
  // Helper Functions
  // ============================================================================

  const clearAgents = useCallback(() => {
    form.setFields({
      agentdealer_id: undefined,
      directordealer_id: undefined,
    });
    setQ(prev => ({
      ...prev,
      agentdealer_name: undefined,
      directordealer_name: undefined,
    }));
  }, [form]);

  const clearActions = useCallback(() => {
    form.setFields({
      action_id: undefined,
    });
    setQ(prev => ({
      ...prev,
      action_name: undefined,
      action_price: undefined,
      prepayment_amount: undefined,
      action_has_prepayment: false,
    }));
  }, [form]);

  const clearModelData = useCallback(() => {
    deleteModification();
    deleteColor();
    form.untouch();
  }, [deleteModification, deleteColor, form]);

  const loadModificationData = useCallback(async (modificationId: number) => {
    try {
      const result = await form.post<Partial<OrderQuery>>('&modification_data', { modification_id: modificationId });
      setQ(prev => ({ ...prev, ...result }));
    } catch (error) {
      console.error('Failed to load modification data:', error);
    }
  }, [form]);

  const loadCarData = useCallback(async () => {
    const { dealer_id, modification_id, color_id } = form.data;
    
    if (modification_id && color_id) {
      try {
        const result = await form.post<Partial<OrderQuery>>('&car_data', {
          dealer_id,
          modification_id,
          color_id,
        });
        setQ(prev => ({ ...prev, ...result }));
      } catch (error) {
        console.error('Failed to load car data:', error);
      }
    }
  }, [form]);

  const refreshAddoptions = useCallback(async () => {
    const { modification_id } = form.data;
    
    if (!modification_id) {
      setQ(prev => ({ ...prev, addoptions: [] }));
      updateAddoptionSum([]);
      return;
    }

    try {
      const result = await form.post<{ column: string[]; data: unknown[][] }>('&addoptions', { 
        idModification: modification_id,
      });
      
      // Map result to AddOption array
      const addoptions: AddOption[] = result.data.map((row: unknown[]) => ({
        id: row[0] as number,
        name: (row[1] as string).split('(')[0], // Remove price from name
        value: '0' as const,
        price: row[3] as number,
        text: row[4] as string,
        price2: (row[3] as number).toLocaleString(),
      }));
      
      setQ(prev => ({ ...prev, addoptions }));
      updateAddoptionSum(addoptions);
    } catch (error) {
      console.error('Failed to load addoptions:', error);
    }
  }, [form]);

  const checkAddoption = useCallback((addoptionId: number, checked: boolean) => {
    setQ(prev => {
      const addoptions = prev.addoptions.map(opt => 
        opt.id === addoptionId ? { ...opt, value: (checked ? '1' : '0') as '0' | '1' } : opt
      ) as AddOption[];
      
      // Update sum
      const sum = addoptions
        .filter(opt => opt.value === '1' && opt.price > 0)
        .reduce((acc, opt) => acc + opt.price, 0);
      
      const price = prev.price || 0;
      const total = price + sum;
      
      return {
        ...prev,
        addoptions,
        addoption_sum: sum,
        price_total: total,
        addoption_sum_str: sum.toLocaleString(),
        price_total_str: total.toLocaleString(),
      };
    });
  }, []);

  const updateAddoptionSum = useCallback((addoptions: AddOption[]) => {
    const sum = addoptions
      .filter(opt => opt.value === '1' && opt.price > 0)
      .reduce((acc, opt) => acc + opt.price, 0);
    
    setQ(prev => {
      const price = prev.price || 0;
      const total = price + sum;
      
      return {
        ...prev,
        addoption_sum: sum,
        price_total: total,
        addoption_sum_str: sum.toLocaleString(),
        price_total_str: total.toLocaleString(),
      };
    });
  }, []);

  // ============================================================================
  // Client Kind Change
  // ============================================================================

  const changeClientKind = useCallback((kind: 'N' | 'L') => {
    setQ(prev => ({ ...prev, client_kind: kind }));
    form.setField('client_id', undefined);
    setQ(prev => ({ ...prev, client_name: undefined }));
    clearActions();
  }, [form, clearActions]);

  // ============================================================================
  // Client History
  // ============================================================================

  const loadClientHistory = useCallback(async () => {
    const { client_id } = form.data;
    if (!client_id) return;

    try {
      const result = await form.post<{ column: string[]; data: unknown[][] }>('&client_history', { client_id });
      
      // Map to history array
      const history = result.data.map((row: unknown[]) => ({
        dealer: row[0] as string,
        state: row[1] as string,
        order_date: row[2] as string,
        vin_code: row[3] as string,
        model: row[4] as string,
        modification: row[5] as string,
        color: row[6] as string,
      }));
      
      setQ(prev => ({ ...prev, client_history: history }));
    } catch (error) {
      console.error('Failed to load client history:', error);
    }
  }, [form]);

  // ============================================================================
  // Captcha
  // ============================================================================

  const updateCaptcha = useCallback(() => {
    setQ(prev => ({ ...prev, captcha_url: `/backend/captcha?${+new Date()}` }));
  }, []);

  // ============================================================================
  // Deal Time Clock
  // ============================================================================

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleString('ru-RU', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setQ(prev => ({ ...prev, deal_time: timeStr }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // ============================================================================
  // Action Info Loading
  // ============================================================================

  useEffect(() => {
    const { action_id, modification_id, color_id } = form.data;
    
    if (action_id && modification_id && color_id) {
      form.post<{ price: number; prepayment_amount: number }>('&action_info', {
        action_id,
        modification_id,
        color_id,
      }).then(result => {
        setQ(prev => ({
          ...prev,
          action_price: result.price,
          prepayment_amount: result.prepayment_amount,
          action_has_prepayment: !!result.prepayment_amount,
        }));
      }).catch(console.error);
    } else {
      setQ(prev => ({
        ...prev,
        action_price: undefined,
        prepayment_amount: undefined,
        action_has_prepayment: false,
      }));
    }
  }, [form.data.action_id, form.data.modification_id, form.data.color_id, form]);

  // ============================================================================
  // Return
  // ============================================================================

  return {
    // Form state
    ...form,
    
    // Query state
    q,
    setQ,
    
    // Lookups
    lookups: {
      dealers: dealersLookup,
      clients: clientsLookup,
      models: modelsLookup,
      modifications: modificationsLookup,
      colors: colorsLookup,
      actions: actionsLookup,
    },
    
    // Selection handlers
    setDealer,
    deleteDealer,
    setModel,
    deleteModel,
    setModification,
    deleteModification,
    setColor,
    deleteColor,
    
    // Actions
    clearActions,
    clearAgents,
    changeClientKind,
    
    // Addoptions
    checkAddoption,
    refreshAddoptions,
    
    // Client history
    loadClientHistory,
    
    // Captcha
    updateCaptcha,
    
    // Status helpers
    ORDER_STATES,
    HISTORY_ORDER_STATES,
    getOrderStateLabel: (state: string) => ORDER_STATES[state] || state,
  };
}

// ============================================================================
// Validation Function
// ============================================================================

function validateOrder(data: OrderData): Record<string, string> {
  const errors: Record<string, string> = {};
  
  if (!data.dealer_id) {
    errors.dealer_id = 'Выберите дилера';
  }
  
  if (!data.client_id) {
    errors.client_id = 'Выберите клиента';
  }
  
  if (!data.model_id) {
    errors.model_id = 'Выберите модель';
  }
  
  if (!data.modification_id) {
    errors.modification_id = 'Выберите модификацию';
  }
  
  if (!data.color_id) {
    errors.color_id = 'Выберите цвет';
  }

  // Tip contract validation
  if (data.tip_contract === 'M') {
    const validModifications = [347, 329, 471, 356, 350, 358, 351];
    if (!validModifications.includes(data.modification_id || 0)) {
      errors.tip_contract = 'Неверная модификация для данного типа контракта';
    } else if (!data.price_first || data.price_first < (data.price || 0) * 0.6) {
      errors.price_first = `Минимальный первоначальный взнос: ${((data.price || 0) * 0.6).toLocaleString()}`;
    }
  }
  
  if (data.tip_contract === 'K') {
    if (!data.price_first || data.price_first < (data.price || 0) / 2) {
      errors.price_first = `Минимальный первоначальный взнос: ${((data.price || 0) / 2).toLocaleString()}`;
    }
  }

  return errors;
}

// ============================================================================
// Helper Functions
// ============================================================================

function prepareOrderData(data: OrderData): OrderData {
  return {
    ...data,
    // Add any data transformations needed before save
  };
}

function calculateBorderColor(hexValue?: string): string {
  if (!hexValue) return '#ccc';
  
  // Calculate brightness
  const r = parseInt(hexValue.slice(1, 3), 16);
  const g = parseInt(hexValue.slice(3, 5), 16);
  const b = parseInt(hexValue.slice(5, 7), 16);
  
  const brightness = r + g + b;
  
  return brightness > 600 ? '#ccc' : hexValue;
}

export type OrderFormReturn = ReturnType<typeof useOrderForm>;
