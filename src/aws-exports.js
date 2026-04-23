const awsconfig = {
  Auth: {
    Cognito: {
      userPoolId: 'YOUR_USER_POOL_ID',           // e.g. us-east-1_xxxxxxxxx
      userPoolClientId: 'YOUR_USER_POOL_CLIENT_ID', // e.g. 1abc2defghij3klmnopqrstu4v
      loginWith: {
        email: true,
      },
    },
  },
};

export default awsconfig;
