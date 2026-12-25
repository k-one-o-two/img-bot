import { getCollections } from "./db.js";
import { utils } from "./utils.js";
import { settings } from "./settings.js";

const addPhoto = async (
  filename: string,
  userId: number,
  userName: string | undefined,
  displayName: string | undefined,
): Promise<number | null> => {
  const collections = await getCollections();
  const existingRecord = await collections.contest.findOne({ userId });
  if (existingRecord) {
    // we already have this persons photo
    return null;
  }

  // count to add to watermark
  const currentLength = await collections.contest.countDocuments({});
  await utils.addWatermark(
    filename,
    `Best of ${settings.contestYear} contest: ${currentLength + 1}`,
    undefined,
    {
      noPalette: true,
    },
  );

  await collections.contest.insertOne({
    userId,
    userName,
    displayName,
    filename,
    photoIndex: currentLength + 1,
    votes: 0,
  });

  return await collections.contest.countDocuments({});
};

const getContestList = async () => {
  const collections = await getCollections();
  const files = await collections.contest.find().toArray();

  return files;
};

const recordVote = async (
  voterUserId: number,
  photoIndex: number,
): Promise<string | null> => {
  const collections = await getCollections();

  const hasVoted = await collections.voters.findOne({ voterUserId });
  if (hasVoted) {
    return "You can only vote once";
  }

  const photo = await collections.contest.findOne({ photoIndex });

  if (!photo) {
    return "No such photo exists";
  }

  if (voterUserId === photo.userId) {
    return "You can not vote for yourself";
  }

  await collections.contest.updateOne(
    { _id: photo._id },
    { $inc: { votes: 1 } },
  );

  await collections.voters.insertOne({ voterUserId });

  return null;
};

export const contest = {
  addPhoto,
  getContestList,
  recordVote,
};
