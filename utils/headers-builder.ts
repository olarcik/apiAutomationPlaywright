export class HeadersBuilder {
  /**
   * @param platform 'Android' | 'iOS'
   * @param sessionId optional OperationId
   */
  static commonHeaders(platform: 'Android' | 'iOS', sessionId?: string) {
    const isAndroid = platform === 'Android';

    const baseHeaders = isAndroid
      ? {
          'Accept-Language': 'en',
          'PLATFORM': 'Android',
          'VERSION': '14',
          'DEVICE': 'S25GH'
        }
      : {
          'Accept-Language': 'en',
          'PLATFORM': 'iOS',
          'VERSION': '26',
          'DEVICE': 'i16'
        };

    //Add operationId if exists
    return sessionId
      ? { ...baseHeaders, OperationId: sessionId }
      : baseHeaders;
  }

  /**
   * Headers for Confirmation
   * (confirmationStart / confirmationComplete)
   */
  static confirmationServiceHeaders(platform: 'Android' | 'iOS') {
    const isAndroid = platform === 'Android';

    return isAndroid
      ? {
          'Accept-Language': 'en',
          'PLATFORM': 'Android',
          'VERSION': '14',
          'DEVICE': 'S25GH',
          'DEVICE-Locale': 'en'
        }
      : {
          'Accept-Language': 'en',
          'PLATFORM': 'iOS',
          'VERSION': '26',
          'DEVICE': 'i16',
          'DEVICE-Locale': 'en'
        };
  }
}
