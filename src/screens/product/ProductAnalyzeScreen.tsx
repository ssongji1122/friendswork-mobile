import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Alert,
  Platform,
  ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import * as Clipboard from 'expo-clipboard';
import { colors, spacing, typography, shadows } from '../../theme';
import { Card } from '../../components/common/Card';
import { kakaoMessageApi, ProductInfo } from '../../services/kakaoMessageApi';

interface ProductData {
  number: string;
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  expiryDate?: string;
  pickupDate: string;
  options?: string[];
  promotion?: string;
}

const defaultProduct: ProductData = {
  number: '',
  name: '',
  description: '',
  price: '',
  originalPrice: '',
  expiryDate: '',
  pickupDate: '바로 픽업 가능',
  options: [],
  promotion: '',
};

const pickupOptions = [
  '바로 픽업 가능',
  '매장 방문 주문가능',
  '01월 06일 이후 픽업 가능',
  '01월 08일 이후 픽업 가능',
  '01월 09일 이후 픽업 가능',
  '직접 입력',
];

export default function ProductAnalyzeScreen() {
  const [products, setProducts] = useState<ProductData[]>([{ ...defaultProduct, number: '01' }]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [generatedText, setGeneratedText] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const currentProduct = products[currentIndex];

  // 이미지 선택 및 분석
  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      analyzeImage(result.assets[0].uri);
    }
  };

  // 카메라로 촬영
  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert('권한 필요', '카메라 권한이 필요합니다.');
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled && result.assets[0]) {
      analyzeImage(result.assets[0].uri);
    }
  };

  // 이미지 분석 (OCR + AI)
  const analyzeImage = async (imageUri: string) => {
    setIsAnalyzing(true);
    try {
      // 실제 API 호출
      const result = await kakaoMessageApi.analyzeImage(imageUri, currentProduct.number);

      if (result.success && result.product) {
        // 분석 결과로 현재 상품 업데이트
        updateProduct(currentIndex, {
          name: result.product.name || '',
          description: result.product.description || '',
          price: result.product.price || '',
          originalPrice: result.product.original_price || '',
          expiryDate: result.product.expiry_date || '',
          options: result.product.options || [],
        });

        Alert.alert(
          '분석 완료',
          `상품 정보가 추출되었습니다.\n신뢰도: ${Math.round(result.confidence * 100)}%\n\n내용을 확인하고 수정해주세요.`,
          [{ text: '확인' }]
        );
      } else {
        Alert.alert(
          '분석 실패',
          result.suggestions?.join('\n') || '이미지를 분석할 수 없습니다. 수동으로 입력해주세요.'
        );
      }
    } catch (error) {
      console.error('이미지 분석 오류:', error);
      Alert.alert('분석 실패', '이미지 분석 중 오류가 발생했습니다. 수동으로 입력해주세요.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  // 바코드 스캔/입력
  const scanBarcode = async () => {
    Alert.prompt(
      '바코드 입력',
      '바코드 번호를 입력해주세요 (8자리 또는 13자리)',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '조회',
          onPress: async (barcode: string | undefined) => {
            if (!barcode || barcode.trim() === '') return;

            setIsAnalyzing(true);
            try {
              const result = await kakaoMessageApi.analyzeBarcode(barcode.trim(), currentProduct.number);

              if (result.success && result.product) {
                updateProduct(currentIndex, {
                  name: result.product.name || '',
                  description: result.product.description || '',
                  price: result.product.price || '',
                  originalPrice: result.product.original_price || '',
                  expiryDate: result.product.expiry_date || '',
                  options: result.product.options || [],
                });

                Alert.alert('조회 완료', '상품 정보를 찾았습니다. 내용을 확인해주세요.');
              } else {
                Alert.alert(
                  '조회 실패',
                  result.message || '바코드에 해당하는 상품을 찾을 수 없습니다.'
                );
              }
            } catch (error) {
              console.error('바코드 조회 오류:', error);
              Alert.alert('조회 실패', '바코드 조회 중 오류가 발생했습니다.');
            } finally {
              setIsAnalyzing(false);
            }
          },
        },
      ],
      'plain-text',
      '',
      'number-pad'
    );
  };

  // 상품 정보 업데이트
  const updateProduct = (index: number, updates: Partial<ProductData>) => {
    setProducts(prev => {
      const newProducts = [...prev];
      newProducts[index] = { ...newProducts[index], ...updates };
      return newProducts;
    });
  };

  // 새 상품 추가
  const addProduct = () => {
    const newNumber = String(products.length + 1).padStart(2, '0');
    setProducts(prev => [...prev, { ...defaultProduct, number: newNumber }]);
    setCurrentIndex(products.length);
  };

  // 상품 삭제
  const removeProduct = (index: number) => {
    if (products.length === 1) {
      Alert.alert('삭제 불가', '최소 1개의 상품이 필요합니다.');
      return;
    }

    Alert.alert('상품 삭제', `${products[index].name || `상품 ${products[index].number}`}을(를) 삭제하시겠습니까?`, [
      { text: '취소', style: 'cancel' },
      {
        text: '삭제',
        style: 'destructive',
        onPress: () => {
          setProducts(prev => {
            const newProducts = prev.filter((_, i) => i !== index);
            // 번호 재정렬
            return newProducts.map((p, i) => ({
              ...p,
              number: String(i + 1).padStart(2, '0'),
            }));
          });
          if (currentIndex >= products.length - 1) {
            setCurrentIndex(Math.max(0, currentIndex - 1));
          }
        },
      },
    ]);
  };

  // 카카오톡 메시지 형식으로 변환
  const generateKakaoMessage = useCallback(() => {
    return products.map(product => {
      let message = `🔸${product.number}. ${product.name}`;

      if (product.description) {
        message += `\n##${product.description}`;
      }

      if (product.promotion) {
        message += `\n${product.promotion}`;
      }

      message += `\n⭐오픈채팅방 예약특가 """${product.price}원"""`;

      if (product.options && product.options.length > 0) {
        product.options.forEach((opt, i) => {
          message += `\n${i + 1}. ${opt}`;
        });
      }

      if (product.expiryDate) {
        message += `\n유통기한 : ${product.expiryDate}`;
      }

      message += `\n**${product.pickupDate}`;

      return message;
    }).join('\n\n\n');
  }, [products]);

  // 미리보기 생성
  const handlePreview = () => {
    const message = generateKakaoMessage();
    setGeneratedText(message);
    setShowPreview(true);
  };

  // 클립보드 복사
  const copyToClipboard = async () => {
    const message = generateKakaoMessage();
    await Clipboard.setStringAsync(message);
    Alert.alert('복사 완료', '카카오톡 메시지가 클립보드에 복사되었습니다.');
  };

  // 옵션 추가
  const addOption = () => {
    const currentOptions = currentProduct.options || [];
    updateProduct(currentIndex, {
      options: [...currentOptions, ''],
    });
  };

  // 옵션 업데이트
  const updateOption = (optionIndex: number, value: string) => {
    const currentOptions = [...(currentProduct.options || [])];
    currentOptions[optionIndex] = value;
    updateProduct(currentIndex, { options: currentOptions });
  };

  // 옵션 삭제
  const removeOption = (optionIndex: number) => {
    const currentOptions = (currentProduct.options || []).filter((_, i) => i !== optionIndex);
    updateProduct(currentIndex, { options: currentOptions });
  };

  if (showPreview) {
    return (
      <View style={styles.container}>
        <View style={styles.previewHeader}>
          <TouchableOpacity onPress={() => setShowPreview(false)} style={styles.backButton}>
            <MaterialCommunityIcons name="arrow-left" size={24} color={colors.gray700} />
          </TouchableOpacity>
          <Text style={styles.previewTitle}>미리보기</Text>
          <TouchableOpacity onPress={copyToClipboard} style={styles.copyButton}>
            <MaterialCommunityIcons name="content-copy" size={20} color={colors.white} />
            <Text style={styles.copyButtonText}>복사</Text>
          </TouchableOpacity>
        </View>

        <ScrollView style={styles.previewContent}>
          <Text style={styles.previewText}>{generatedText}</Text>
        </ScrollView>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* 상품 탭 */}
      <View style={styles.tabContainer}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {products.map((product, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.tab, currentIndex === index && styles.tabActive]}
              onPress={() => setCurrentIndex(index)}
              onLongPress={() => removeProduct(index)}
            >
              <Text style={[styles.tabText, currentIndex === index && styles.tabTextActive]}>
                {product.number}. {product.name || '새 상품'}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={styles.addTab} onPress={addProduct}>
            <MaterialCommunityIcons name="plus" size={20} color={colors.primary} />
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* 입력 방식 선택 */}
        <Card style={styles.inputMethodCard}>
          <Text style={styles.sectionTitle}>상품 정보 입력</Text>
          <View style={styles.inputMethods}>
            <TouchableOpacity style={styles.inputMethodButton} onPress={pickImage}>
              <View style={[styles.inputMethodIcon, { backgroundColor: colors.primaryLight }]}>
                <MaterialCommunityIcons name="image" size={28} color={colors.primary} />
              </View>
              <Text style={styles.inputMethodText}>갤러리</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.inputMethodButton} onPress={takePhoto}>
              <View style={[styles.inputMethodIcon, { backgroundColor: colors.successLight }]}>
                <MaterialCommunityIcons name="camera" size={28} color={colors.success} />
              </View>
              <Text style={styles.inputMethodText}>카메라</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.inputMethodButton} onPress={scanBarcode}>
              <View style={[styles.inputMethodIcon, { backgroundColor: colors.warningLight }]}>
                <MaterialCommunityIcons name="barcode-scan" size={28} color={colors.warning} />
              </View>
              <Text style={styles.inputMethodText}>바코드</Text>
            </TouchableOpacity>
          </View>

          {isAnalyzing && (
            <View style={styles.analyzingContainer}>
              <ActivityIndicator size="large" color={colors.primary} />
              <Text style={styles.analyzingText}>이미지 분석 중...</Text>
            </View>
          )}
        </Card>

        {/* 상품 정보 입력 폼 */}
        <Card style={styles.formCard}>
          <Text style={styles.sectionTitle}>상품 정보</Text>

          <View style={styles.formGroup}>
            <Text style={styles.label}>상품번호</Text>
            <TextInput
              style={styles.input}
              value={currentProduct.number}
              onChangeText={(text) => updateProduct(currentIndex, { number: text })}
              placeholder="01"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>상품명 *</Text>
            <TextInput
              style={styles.input}
              value={currentProduct.name}
              onChangeText={(text) => updateProduct(currentIndex, { name: text })}
              placeholder="예: 오에르 미백/주름 부스팅 크림50ml"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>상품 설명 (##으로 표시)</Text>
            <TextInput
              style={[styles.input, styles.textArea]}
              value={currentProduct.description}
              onChangeText={(text) => updateProduct(currentIndex, { description: text })}
              placeholder="예: 영양크림을 응축한 듯한 묵직한 부스팅 크림"
              multiline
              numberOfLines={2}
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>프로모션 문구</Text>
            <TextInput
              style={styles.input}
              value={currentProduct.promotion}
              onChangeText={(text) => updateProduct(currentIndex, { promotion: text })}
              placeholder="예: 오픈채팅방 단독 ★1+1★ 특가"
            />
          </View>

          <View style={styles.formRow}>
            <View style={[styles.formGroup, { flex: 1, marginRight: spacing.sm }]}>
              <Text style={styles.label}>판매가 *</Text>
              <TextInput
                style={styles.input}
                value={currentProduct.price}
                onChangeText={(text) => updateProduct(currentIndex, { price: text })}
                placeholder="6,900"
                keyboardType="numeric"
              />
            </View>
            <View style={[styles.formGroup, { flex: 1 }]}>
              <Text style={styles.label}>정가 (선택)</Text>
              <TextInput
                style={styles.input}
                value={currentProduct.originalPrice}
                onChangeText={(text) => updateProduct(currentIndex, { originalPrice: text })}
                placeholder="12,000"
                keyboardType="numeric"
              />
            </View>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>유통기한 (선택)</Text>
            <TextInput
              style={styles.input}
              value={currentProduct.expiryDate}
              onChangeText={(text) => updateProduct(currentIndex, { expiryDate: text })}
              placeholder="2026-08-01"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>픽업 가능일</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.pickupOptions}>
              {pickupOptions.map((option) => (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.pickupOption,
                    currentProduct.pickupDate === option && styles.pickupOptionActive,
                  ]}
                  onPress={() => {
                    if (option === '직접 입력') {
                      updateProduct(currentIndex, { pickupDate: '' });
                    } else {
                      updateProduct(currentIndex, { pickupDate: option });
                    }
                  }}
                >
                  <Text style={[
                    styles.pickupOptionText,
                    currentProduct.pickupDate === option && styles.pickupOptionTextActive,
                  ]}>
                    {option}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
            {!pickupOptions.includes(currentProduct.pickupDate) && (
              <TextInput
                style={[styles.input, { marginTop: spacing.sm }]}
                value={currentProduct.pickupDate}
                onChangeText={(text) => updateProduct(currentIndex, { pickupDate: text })}
                placeholder="직접 입력 (예: 01월 10일 이후 픽업 가능)"
              />
            )}
          </View>
        </Card>

        {/* 옵션 (사이즈, 컬러 등) */}
        <Card style={styles.formCard}>
          <View style={styles.optionHeader}>
            <Text style={styles.sectionTitle}>옵션 (사이즈/용량 등)</Text>
            <TouchableOpacity onPress={addOption} style={styles.addOptionButton}>
              <MaterialCommunityIcons name="plus" size={18} color={colors.primary} />
              <Text style={styles.addOptionText}>추가</Text>
            </TouchableOpacity>
          </View>

          {(currentProduct.options || []).map((option, index) => (
            <View key={index} style={styles.optionRow}>
              <Text style={styles.optionNumber}>{index + 1}.</Text>
              <TextInput
                style={[styles.input, styles.optionInput]}
                value={option}
                onChangeText={(text) => updateOption(index, text)}
                placeholder="예: 1,100ml(칸칸이) 6,900원"
              />
              <TouchableOpacity onPress={() => removeOption(index)} style={styles.removeOptionButton}>
                <MaterialCommunityIcons name="close" size={20} color={colors.danger} />
              </TouchableOpacity>
            </View>
          ))}

          {(!currentProduct.options || currentProduct.options.length === 0) && (
            <Text style={styles.noOptionsText}>옵션이 없습니다. 사이즈나 용량별 가격이 다른 경우 추가하세요.</Text>
          )}
        </Card>

        {/* 액션 버튼 */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.previewButton} onPress={handlePreview}>
            <MaterialCommunityIcons name="eye" size={20} color={colors.primary} />
            <Text style={styles.previewButtonText}>미리보기</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.generateButton} onPress={copyToClipboard}>
            <MaterialCommunityIcons name="content-copy" size={20} color={colors.white} />
            <Text style={styles.generateButtonText}>복사하기</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.gray50,
  },
  tabContainer: {
    backgroundColor: colors.white,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  tab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.gray100,
    borderRadius: 20,
    marginRight: spacing.sm,
  },
  tabActive: {
    backgroundColor: colors.primary,
  },
  tabText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
  },
  tabTextActive: {
    color: colors.white,
    fontWeight: '600',
  },
  addTab: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.primaryLight,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.primary,
    borderStyle: 'dashed',
  },
  content: {
    flex: 1,
    padding: spacing.md,
  },
  inputMethodCard: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: '600',
    color: colors.gray800,
    marginBottom: spacing.md,
  },
  inputMethods: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  inputMethodButton: {
    alignItems: 'center',
  },
  inputMethodIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xs,
  },
  inputMethodText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
  },
  analyzingContainer: {
    alignItems: 'center',
    marginTop: spacing.lg,
    padding: spacing.lg,
    backgroundColor: colors.gray50,
    borderRadius: 12,
  },
  analyzingText: {
    marginTop: spacing.sm,
    fontSize: typography.sizes.sm,
    color: colors.gray600,
  },
  formCard: {
    marginBottom: spacing.md,
  },
  formGroup: {
    marginBottom: spacing.md,
  },
  formRow: {
    flexDirection: 'row',
  },
  label: {
    fontSize: typography.sizes.sm,
    fontWeight: '500',
    color: colors.gray700,
    marginBottom: spacing.xs,
  },
  input: {
    backgroundColor: colors.gray50,
    borderWidth: 1,
    borderColor: colors.gray200,
    borderRadius: 8,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    fontSize: typography.sizes.md,
    color: colors.gray800,
  },
  textArea: {
    minHeight: 60,
    textAlignVertical: 'top',
  },
  pickupOptions: {
    flexDirection: 'row',
    marginTop: spacing.xs,
  },
  pickupOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.gray100,
    borderRadius: 20,
    marginRight: spacing.sm,
  },
  pickupOptionActive: {
    backgroundColor: colors.primary,
  },
  pickupOptionText: {
    fontSize: typography.sizes.sm,
    color: colors.gray600,
  },
  pickupOptionTextActive: {
    color: colors.white,
    fontWeight: '500',
  },
  optionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  addOptionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    backgroundColor: colors.primaryLight,
    borderRadius: 16,
  },
  addOptionText: {
    fontSize: typography.sizes.sm,
    color: colors.primary,
    marginLeft: 4,
  },
  optionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  optionNumber: {
    fontSize: typography.sizes.md,
    color: colors.gray600,
    marginRight: spacing.sm,
    width: 24,
  },
  optionInput: {
    flex: 1,
    marginBottom: 0,
  },
  removeOptionButton: {
    marginLeft: spacing.sm,
    padding: spacing.xs,
  },
  noOptionsText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    fontStyle: 'italic',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  previewButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 12,
    paddingVertical: spacing.md,
    ...shadows.sm,
  },
  previewButtonText: {
    marginLeft: spacing.sm,
    fontSize: typography.sizes.md,
    fontWeight: '600',
    color: colors.primary,
  },
  generateButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: spacing.md,
    ...shadows.sm,
  },
  generateButtonText: {
    marginLeft: spacing.sm,
    fontSize: typography.sizes.md,
    fontWeight: '600',
    color: colors.white,
  },
  bottomSpacer: {
    height: 40,
  },
  // 미리보기 스타일
  previewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray200,
  },
  backButton: {
    padding: spacing.xs,
  },
  previewTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: '600',
    color: colors.gray800,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
  },
  copyButtonText: {
    marginLeft: spacing.xs,
    fontSize: typography.sizes.sm,
    fontWeight: '600',
    color: colors.white,
  },
  previewContent: {
    flex: 1,
    padding: spacing.md,
    backgroundColor: '#FEF9C3', // 카카오톡 채팅방 배경색
  },
  previewText: {
    fontSize: typography.sizes.md,
    color: colors.gray800,
    lineHeight: 24,
  },
});
