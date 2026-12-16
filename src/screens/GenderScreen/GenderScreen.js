import React, {useState} from 'react';
import {Image, ScrollView, Text, View} from 'react-native';
import {LinearGradient} from 'expo-linear-gradient';
import {SafeAreaView} from 'react-native-safe-area-context';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import Svg, {LinearGradient as SvgLinearGradient, Path} from 'react-native-svg';

import ScreenHeader from '../../components/ScreenHeader';
import GenderCard from '../../components/GenderCard';
import PrimaryButton from '../../components/PrimaryButton';
import {colors} from '../../components/theme/colors';
import styles from './GenderScreen.styles';

const TOTAL_STEPS = 2;

const GENDER_OPTIONS = [
  {id: 'male', title: 'Male', image: require('../../assets/images/male.png')},
  {id: 'female', title: 'Female', image: require('../../assets/images/female.png')},
  {id: 'other', title: 'Other'},
];

const CARE_FEATURES = [
  {icon: 'scan-helper', label: 'Scan'},
  {icon: 'flask-outline', label: 'Analyze'},
  {icon: 'clipboard-check-outline', label: 'Report'},
  {icon: 'shield-check-outline', label: 'Safety'},
];

export default function GenderScreen({onNext, onBack}) {
  const [selectedGender, setSelectedGender] = useState(null);

  return (
    <LinearGradient colors={colors.gradient} style={styles.flex}>
      <SafeAreaView style={styles.flex}>
        <ScrollView
          style={styles.flex}
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}>
          <ScreenHeader
            step={1}
            totalSteps={TOTAL_STEPS}
            brand="AnalysisAI"
            showSkip={false}
            onBack={onBack}
          />

          <Text style={styles.stepLabel}>STEP 1 OF {TOTAL_STEPS}</Text>
          <Text style={styles.title}>Help us personalize your product insights</Text>
          <Text style={styles.subtitle}>
            Tell us a bit about yourself so we can give you more accurate skincare, haircare,
            and body care recommendations.
          </Text>

          <View style={styles.cardsRow}>
            {GENDER_OPTIONS.map(option => (
              <GenderCard
                key={option.id}
                option={option}
                selected={selectedGender === option.id}
                onPress={() => setSelectedGender(option.id)}
              />
            ))}
          </View>

          <View style={styles.promoCard}>
            <Svg
              style={styles.promoCurve}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              pointerEvents="none">
              <SvgLinearGradient id="promoLavenderGradient" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#F8F2FF" />
                <stop offset="0.55" stopColor="#E9D5FA" />
                <stop offset="1" stopColor="#D7B4F2" />
              </SvgLinearGradient>
              <Path
                d="M100 0H57C76 14 86 30 83 48c-3 20-18 38-38 52h55Z"
                fill="url(#promoLavenderGradient)"
              />
            </Svg>
            <View style={styles.promoCopy}>
              <Text style={styles.promoTitle}>Personal Care{ '\n' }Insights for{ '\n' }Everyone</Text>
              <View style={styles.promoDivider} />
              <View style={styles.careFeatures}>
                {CARE_FEATURES.map(feature => (
                  <View key={feature.label} style={styles.careFeature}>
                    <MaterialCommunityIcons name={feature.icon} size={13} color={colors.primary} />
                    <Text style={styles.careLabel}>{feature.label}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View style={styles.promoImageFrame}>
              <Image
                source={require('../../assets/images/products.png')}
                style={styles.promoImage}
                resizeMode="contain"
              />
            </View>
          </View>
        </ScrollView>

        <View style={styles.buttonWrap}>
          <PrimaryButton
            label="Next"
            onPress={() => onNext?.(selectedGender)}
            disabled={!selectedGender}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
