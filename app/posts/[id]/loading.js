export default function PostLoading() {
  const ShimmerBox = ({ width = '100%', height = '24px' }) => (
    <div>Loading...</div>
  );

  return (
    <div>
      <ShimmerBox width="96px" height="24px" />

      <div>
        <ShimmerBox height="32px" />
        <ShimmerBox width="33%" height="16px" />

        <div>
          <ShimmerBox />
          <ShimmerBox />
          <ShimmerBox width="66%" />
        </div>

        <div>
          <ShimmerBox />
        </div>
      </div>

      <div>
        <ShimmerBox width="25%" height="24px" />
        <div>
          {[1, 2, 3].map((i) => (
            <div key={i}>
              <ShimmerBox width="33%" height="16px" />
              <ShimmerBox width="50%" height="12px" />
              <div>
                <ShimmerBox />
                <ShimmerBox width="83%" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
