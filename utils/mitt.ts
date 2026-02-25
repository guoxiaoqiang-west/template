import mitt from 'mitt';

type TEvent = {
	onCity:void;
	refreshAddress:void;
	refreshRecord:void;
}
const emitter = mitt<TEvent>();

export default emitter;