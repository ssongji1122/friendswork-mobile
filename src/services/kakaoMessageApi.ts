/**
 * 카카오톡 메시지 생성 API 서비스
 */

// API 기본 URL
const API_BASE_URL = typeof __DEV__ !== 'undefined' && __DEV__
  ? 'http://localhost:8000'
  : 'https://thegoodfriends.onrender.com';

export interface ProductInfo {
  number: string;
  name: string;
  description?: string;
  price: string;
  original_price?: string;
  expiry_date?: string;
  pickup_date: string;
  options?: string[];
  promotion?: string;
}

export interface GenerateMessageResponse {
  success: boolean;
  message: string;
  product_count: number;
}

export interface ImageAnalyzeResponse {
  success: boolean;
  product?: ProductInfo;
  confidence: number;
  raw_text?: string;
  suggestions: string[];
}

export interface BarcodeAnalyzeResponse {
  success: boolean;
  product?: ProductInfo;
  message?: string;
  suggestions?: string[];
  source?: string;
}

export interface MessageTemplate {
  id: string;
  name: string;
  description: string;
  sample: string;
}

export interface PreviewStats {
  total_products: number;
  character_count: number;
  line_count: number;
  has_options: boolean;
  has_expiry: boolean;
  has_promotion: boolean;
}

export interface PreviewResponse {
  success: boolean;
  message: string;
  stats: PreviewStats;
}

/**
 * 카카오톡 메시지 API
 */
export const kakaoMessageApi = {
  /**
   * 상품 정보로 카카오톡 메시지 생성
   */
  generateMessage: async (products: ProductInfo[]): Promise<GenerateMessageResponse> => {
    const response = await fetch(`${API_BASE_URL}/api/v1/friendswork/kakao-message/generate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ products }),
    });

    if (!response.ok) {
      throw new Error('메시지 생성 실패');
    }

    return response.json();
  },

  /**
   * 이미지 분석하여 상품 정보 추출
   */
  analyzeImage: async (imageUri: string, productNumber: string = '01'): Promise<ImageAnalyzeResponse> => {
    const formData = new FormData();

    // 이미지 파일 추가
    const filename = imageUri.split('/').pop() || 'image.jpg';
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : 'image/jpeg';

    formData.append('image', {
      uri: imageUri,
      name: filename,
      type,
    } as any);

    formData.append('product_number', productNumber);

    const response = await fetch(`${API_BASE_URL}/api/v1/friendswork/kakao-message/analyze-image`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('이미지 분석 실패');
    }

    return response.json();
  },

  /**
   * 바코드로 상품 정보 조회
   */
  analyzeBarcode: async (barcode: string, productNumber: string = '01'): Promise<BarcodeAnalyzeResponse> => {
    const formData = new FormData();
    formData.append('barcode', barcode);
    formData.append('product_number', productNumber);

    const response = await fetch(`${API_BASE_URL}/api/v1/friendswork/kakao-message/analyze-barcode`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('바코드 조회 실패');
    }

    return response.json();
  },

  /**
   * 메시지 템플릿 목록 조회
   */
  getTemplates: async (): Promise<{ templates: MessageTemplate[] }> => {
    const response = await fetch(`${API_BASE_URL}/api/v1/friendswork/kakao-message/templates`);

    if (!response.ok) {
      throw new Error('템플릿 조회 실패');
    }

    return response.json();
  },

  /**
   * 메시지 미리보기
   */
  preview: async (products: ProductInfo[]): Promise<PreviewResponse> => {
    const response = await fetch(`${API_BASE_URL}/api/v1/friendswork/kakao-message/preview`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ products }),
    });

    if (!response.ok) {
      throw new Error('미리보기 실패');
    }

    return response.json();
  },
};

export default kakaoMessageApi;
