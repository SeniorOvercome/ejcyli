// free signals: https://194-242-56-10.sslip.io/m/gh
import { useAppSelector } from '../../hooks';
import SignMessage from '../SignMessage/SignMessage';

function ManualSign(props: {
  open: boolean;
  openAction: (status: boolean) => void;
}) {
  const { sspWalletExternalIdentity: wExternalIdentity, identityChain } =
    useAppSelector((state) => state.sspState);

  const handleExit = () => {
    props.openAction(false);
  };

  return (
    <SignMessage
      open={props.open}
      address={wExternalIdentity}
      message={''}
      chain={identityChain}
      exitAction={handleExit}
    />
  );
}

export default ManualSign;
