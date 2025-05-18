import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 20,
    alignItems: 'center',
    flexGrow: 1,
  },
  logo: {
    width: '100%',
    height: 80,
    marginBottom: 20,
    marginTop: 50,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    letterSpacing: 1,
  },
  stepContainer: {
    width: '100%',
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 5,
  },
  stepText: {
    fontSize: 14,
    marginBottom: 10,
    lineHeight: 20,
  },
  button: {
    marginTop: 30,
    backgroundColor: '#0B2B55',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
});

export default styles;
