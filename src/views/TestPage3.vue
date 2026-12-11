<template>
  <div>
    <div>
      <p>Upload an image to Firebase:</p>
      <input type="file" @change="previewImage" accept="image/*" />
    </div>

    <div>
      <p>
        Progress: {{uploadValue.toFixed()+"%"}}
        <progress
          id="progress"
          :value="uploadValue"
          max="100"
        ></progress>
      </p>
    </div>
    <div v-if="imageData!=null">
      <img class="preview" :src="picture" />
      <br />
      <button @click="onUpload">Upload</button>
    </div>
  </div>
</template>

<script>
import { getStorage, ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";

export default {
  name: "TestPage3",
  data() {
    return {
      imageData: null,
      picture: null,
      uploadValue: 0
    };
  },
  methods: {
    previewImage(event) {
      this.uploadValue = 0;
      this.picture = null;
      this.imageData = event.target.files[0];
      console.log(event.target.files[0].name);
    },

    onUpload() {
      this.picture = null;
      const storageRef = ref(getStorage(), `${this.imageData.name}`);
      const uploadTask = uploadBytesResumable(storageRef, this.imageData);
      uploadTask.on(
        `state_changed`,
        snapshot => {
          this.uploadValue =
            (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        },
        error => {
          console.log(error.message);
        },
        () => {
          this.uploadValue = 100;
          getDownloadURL(uploadTask.snapshot.ref).then(url => {
            this.picture = url;
          });
        }
      );
    }
  }
};
</script>

<style scoped="">
img.preview {
  width: 200px;
}
</style>
