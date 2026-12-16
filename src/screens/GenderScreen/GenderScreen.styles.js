import {StyleSheet} from 'react-native';
import {colors} from '../../components/theme/colors';

export default StyleSheet.create({
  flex: {flex: 1},
  content: {paddingHorizontal: 20, paddingBottom: 20},
  stepLabel: {marginTop: 22, fontSize: 12, fontWeight: '700', letterSpacing: 2.3, color: colors.stepLabel},
  title: {marginTop: 10, maxWidth: 370, fontSize: 31, lineHeight: 37, fontWeight: '800', color: colors.textDark},
  subtitle: {marginTop: 10, fontSize: 15, lineHeight: 22, color: colors.textMuted},
  cardsRow: {flexDirection: 'row', gap: 9, marginTop: 22},
  promoCard: {position: 'relative', minHeight: 235, marginTop: 22, padding: 16, overflow: 'hidden', borderRadius: 24, backgroundColor: '#FCFBFE', borderWidth: 1, borderColor: colors.cardBorder},
  promoCurve: {position: 'absolute', zIndex: 1, top: 0, right: 0, bottom: 0, left: 0},
  promoCopy: {position: 'relative', width: '54%', zIndex: 3},
  promoTitle: {zIndex: 3, fontSize: 22, lineHeight: 26, fontWeight: '800', color: '#6042B5'},
  promoDivider: {zIndex: 3, width: 54, height: 2, marginTop: 12, marginBottom: 14, borderRadius: 2, backgroundColor: '#6042B5'},
  careFeatures: {zIndex: 3, width: '100%', flexDirection: 'row', flexWrap: 'wrap', gap: 5},
  careFeature: {zIndex: 3, width: '47%', minWidth: 0, minHeight: 38, paddingHorizontal: 5, paddingVertical: 5, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, borderRadius: 999, backgroundColor: '#F0E9FA', borderWidth: 1, borderColor: colors.white},
  careLabel: {flex: 1, minWidth: 0, fontSize: 11, lineHeight: 13, fontWeight: '600', color: '#49358C', textAlign: 'left'},
  promoImageFrame: {position: 'absolute', zIndex: 2, right: 0, bottom: 10, width: '50%', height: '75%', borderRadius: 18},
  promoImage: {width: '100%', height: '100%'},
  buttonWrap: {paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16},
});
