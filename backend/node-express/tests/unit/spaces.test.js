import test from 'node:test';
import assert from 'node:assert/strict';
import { toDbSpaceType } from '../../src/utils/spaceType.js';

test('les types de l’interface correspondent aux types de la base', () => {
  assert.equal(toDbSpaceType('desk'), 'DESK');
  assert.equal(toDbSpaceType('room'), 'MEETING_ROOM');
  assert.equal(toDbSpaceType('autre'), null);
});
