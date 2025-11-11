import { FloatingWhatsApp } from 'react-floating-whatsapp';

export default function FloatingWhatsAppButton() {
  return (
    <div>
      <FloatingWhatsApp
        phoneNumber='+91-9312047770'
        accountName='Flex-o-Pack'
        onClick={() => {
          console.log('Hello, how can we help you?');
        }}
        onSubmit={() => {
          console.log('Hello, how can we help you?');
        }}
        onClose={() => {
          console.log('Hello, how can we help you?');
        }}
        onLoopDone={() => {
          console.log('Hello, how can we help you?');
        }}
        avatar='/whatsapp-logo.jpg'
        statusMessage={'Typically replies within a few hours'}
        chatMessage='Hello, how can we help you?'
        placeholder={'Type a message...'}
        darkMode={false}
        allowClickAway={true}
        allowEsc={true}
        className={''}
        buttonClassName={''}
        // style={{}}
        // buttonStyle={{}}
        // chatboxHeight={'100%'}
        chatboxClassName={''}
        // chatboxStyle={{}}
        notification={true}
        notificationDelay={60}
        // notificationSound={true}
        // notificationSoundSrc={'https://www.soundjay.com/button/beep-07.wav'}
        notificationLoop={true}
        // notificationStyle={{}}
        notificationClassName={''}
      />
    </div>
  );
}
