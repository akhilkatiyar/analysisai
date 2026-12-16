import React from 'react';
import {Image, StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {Ionicons} from '@expo/vector-icons';
import {colors} from '../../src/components/theme/colors';

const otherGenderImage = require('../assets/images/svg.jpg');

const GenderCard = ({option, selected, onPress}) => (
  <TouchableOpacity
    style={[styles.card, selected && styles.cardSelected]}
    onPress={onPress}
    activeOpacity={0.85}>
    <View style={[styles.radio, selected && styles.radioSelected]}>
      {selected && <Ionicons name="checkmark" size={15} color={colors.white} />}
    </View>

    <View style={styles.avatarArea}>
      {option.image ? (
        <Image
          source={option.image}
          style={styles.avatarImage}
          resizeMode="contain"
        />
      ) : (
        <Image
          source={otherGenderImage}
          style={styles.otherGenderImage}
          resizeMode="contain"
        />
      )}
    </View>

    <Text style={styles.label}>{option.title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  card: {
    flex: 1,
    height: 200,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 16,
    paddingHorizontal: 6,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: colors.cardBorder,
    backgroundColor: 'rgba(255,255,255,0.85)',
  },
  cardSelected: {
    borderColor: colors.primaryBorder,
    backgroundColor: colors.primaryLight,
  },
  radio: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 2,
    width: 26,
    height: 26,
    borderRadius: 13,
    borderWidth: 1.5,
    borderColor: '#CFC8E6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  avatarArea: {
    width: '100%',
    height: 125,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarImage: {width: '100%', height: '100%'},
  otherGenderImage: {width: 120, height: 120},
  label: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 21,
    color: colors.textDark,
    textAlign: 'center',
  },
});

export default GenderCard;
