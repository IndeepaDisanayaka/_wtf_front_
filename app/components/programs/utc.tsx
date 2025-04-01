export default class ReadableDate extends Date {
  constructor(date: string | number | Date) {
    super(date);
  }
  getReadableDate() {
    const options: Intl.DateTimeFormatOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      timeZoneName: 'short',
    };
    return this.toLocaleDateString('en-US', options);
  }

}